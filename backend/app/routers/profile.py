from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from app.database import db
from app.auth.dependencies import get_current_user
from app.schemas.all_schemas import SkinProfileOut, SkinProfileUpdate, SkinInformation, Preferences

router = APIRouter(prefix="/profile", tags=["Skin Profile"])

@router.get("", response_model=SkinProfileOut)
async def get_profile(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    profile = db.skin_profiles.find_one({"user_id": user_id})
    if not profile:
        # Create default profile if not present
        now_str = datetime.now(timezone.utc).isoformat() + "Z"
        profile = {
            "_id": f"prof_{user_id}",
            "user_id": user_id,
            "skin_information": {
                "skin_type": "combination",
                "primary_concerns": ["hydration", "barrier support"],
                "climate": "temperate",
                "sun_exposure_level": "moderate",
                "makeup_frequency": "occasional"
            },
            "preferences": {
                "routine_complexity": "balanced",
                "explanation_style": "detailed",
                "fragrance_free_only": False,
                "vegan_only": False
            },
            "sensitivities": [],
            "updated_at": now_str
        }
        db.skin_profiles.insert_one(profile)

    return SkinProfileOut(
        id=str(profile["_id"]),
        user_id=profile["user_id"],
        skin_information=SkinInformation(**profile.get("skin_information", {})),
        preferences=Preferences(**profile.get("preferences", {})),
        sensitivities=profile.get("sensitivities", []),
        updated_at=profile.get("updated_at", "")
    )

@router.put("", response_model=SkinProfileOut)
async def update_profile(
    profile_in: SkinProfileUpdate,
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    now_str = datetime.now(timezone.utc).isoformat() + "Z"
    
    update_data = {"updated_at": now_str}
    if profile_in.skin_information is not None:
        update_data["skin_information"] = profile_in.skin_information.model_dump()
    if profile_in.preferences is not None:
        update_data["preferences"] = profile_in.preferences.model_dump()
    if profile_in.sensitivities is not None:
        update_data["sensitivities"] = profile_in.sensitivities
        
    db.skin_profiles.update_one(
        {"user_id": user_id},
        {"$set": update_data},
        upsert=True
    )
    
    updated = db.skin_profiles.find_one({"user_id": user_id})
    return SkinProfileOut(
        id=str(updated["_id"]),
        user_id=updated["user_id"],
        skin_information=SkinInformation(**updated.get("skin_information", {})),
        preferences=Preferences(**updated.get("preferences", {})),
        sensitivities=updated.get("sensitivities", []),
        updated_at=updated.get("updated_at", now_str)
    )
