import base64
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from app.ocr.ocr_service import OCRService
from app.schemas.all_schemas import IngredientExtractResponse, IngredientExplainRequest, IngredientDetail

router = APIRouter(prefix="/ingredients", tags=["Ingredient Intelligence & OCR"])

@router.post("/extract", response_model=IngredientExtractResponse)
async def extract_and_analyze_ingredients(
    file: Optional[UploadFile] = File(None),
    raw_text: Optional[str] = Form(None),
    image_base64: Optional[str] = Form(None)
):
    image_bytes = None
    if file and file.filename:
        image_bytes = await file.read()
    elif image_base64:
        clean_b64 = image_base64
        if "," in clean_b64:
            clean_b64 = clean_b64.split(",")[1]
        try:
            image_bytes = base64.b64decode(clean_b64)
        except Exception:
            pass

    if not raw_text and not image_bytes:
        # Default test ingredients sample
        raw_text = "Water, Niacinamide, Glycerin, Sodium Hyaluronate, Ceramide NP, Centella Asiatica Extract, Panthenol, Squalane."

    result = OCRService.analyze_ingredients(raw_text=raw_text or "", image_bytes=image_bytes)
    return result

@router.post("/explain", response_model=IngredientDetail)
async def explain_ingredient(req: IngredientExplainRequest):
    if not req.ingredient_name:
        raise HTTPException(status_code=400, detail="Ingredient name required")
        
    detail = OCRService._lookup_ingredient(req.ingredient_name)
    return detail
