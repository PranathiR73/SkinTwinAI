import os
import uuid
import base64
from datetime import datetime, timezone
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from app.database import db
from app.auth.dependencies import get_current_user
from app.vision.quality_check import ImageQualityChecker
from app.vision.skin_analysis import SkinAnalysisModel
from app.utils.storage import save_uploaded_image, save_base64_image
from app.schemas.all_schemas import SkinObservationOut, VisibleCharacteristic

router = APIRouter(prefix="/skin", tags=["Skin Analysis & Vision"])

@router.post("/analyze", response_model=SkinObservationOut)
async def analyze_skin(
    file: Optional[UploadFile] = File(None),
    image_base64: Optional[str] = Form(None),
    notes: Optional[str] = Form(""),
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    image_bytes = b""
    image_url = ""
    
    if file and file.filename:
        image_bytes = await file.read()
        image_url = save_uploaded_image(image_bytes, file.filename)
    elif image_base64:
        clean_b64 = image_base64
        if "," in clean_b64:
            clean_b64 = clean_b64.split(",")[1]
        try:
            image_bytes = base64.b64decode(clean_b64)
            image_url = save_uploaded_image(image_bytes, "capture.jpg")
        except Exception:
            raise HTTPException(status_code=400, detail="Invalid base64 image data")
    else:
        # If no image provided, generate a demo capture image for testing
        from app.utils.seed_data import create_sample_skin_image
        image_url = create_sample_skin_image(f"obs_{uuid.uuid4().hex[:8]}.jpg", (232, 202, 184), spot_intensity=2)
        target_path = os.path.join(os.path.dirname(__file__), "..", "uploads", os.path.basename(image_url))
        if os.path.exists(target_path):
            with open(target_path, "rb") as f:
                image_bytes = f.read()

    # Step 1: Run Image Quality Check
    quality_result = ImageQualityChecker.check_image_bytes(image_bytes) if image_bytes else None
    quality_score = quality_result.quality_score if quality_result else 85
    quality_details = quality_result.model_dump() if quality_result else {
        "resolution_ok": True, "lighting_ok": True, "blur_ok": True, "face_visible": True, "can_analyze": True
    }

    # Step 2: Compute Visible Characteristics (Non-Diagnostic)
    characteristics = SkinAnalysisModel.analyze(image_bytes, quality_result) if image_bytes else SkinAnalysisModel._fallback_characteristics()

    # Step 3: Save Observation Document
    obs_id = str(uuid.uuid4())
    now_str = datetime.now(timezone.utc).isoformat() + "Z"
    
    obs_doc = {
        "_id": obs_id,
        "user_id": user_id,
        "image_url": image_url,
        "quality_score": quality_score,
        "quality_details": quality_details,
        "characteristics": [c.model_dump() for c in characteristics],
        "notes": notes or "User skin observation capture",
        "created_at": now_str
    }
    
    db.skin_observations.insert_one(obs_doc)
    
    return SkinObservationOut(
        id=obs_id,
        user_id=user_id,
        image_url=image_url,
        quality_score=quality_score,
        quality_details=quality_details,
        characteristics=characteristics,
        created_at=now_str,
        notes=notes or ""
    )

@router.get("/history", response_model=List[SkinObservationOut])
async def get_observation_history(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    docs = db.skin_observations.find({"user_id": user_id}, sort=[("created_at", 1)])
    
    results = []
    for d in docs:
        chars = [VisibleCharacteristic(**c) for c in d.get("characteristics", [])]
        results.append(SkinObservationOut(
            id=str(d["_id"]),
            user_id=d["user_id"],
            image_url=d.get("image_url", ""),
            quality_score=d.get("quality_score", 85),
            quality_details=d.get("quality_details", {}),
            characteristics=chars,
            created_at=d.get("created_at", ""),
            notes=d.get("notes", "")
        ))
    return results

@router.get("/{obs_id}", response_model=SkinObservationOut)
async def get_observation(obs_id: str, current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    doc = db.skin_observations.find_one({"_id": obs_id, "user_id": user_id})
    if not doc:
        raise HTTPException(status_code=404, detail="Observation not found")
        
    chars = [VisibleCharacteristic(**c) for c in doc.get("characteristics", [])]
    return SkinObservationOut(
        id=str(doc["_id"]),
        user_id=doc["user_id"],
        image_url=doc.get("image_url", ""),
        quality_score=doc.get("quality_score", 85),
        quality_details=doc.get("quality_details", {}),
        characteristics=chars,
        created_at=doc.get("created_at", ""),
        notes=doc.get("notes", "")
    )

@router.delete("/{obs_id}")
async def delete_observation(obs_id: str, current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    res = db.skin_observations.delete_one({"_id": obs_id, "user_id": user_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Observation not found")
    return {"message": "Observation deleted successfully"}
