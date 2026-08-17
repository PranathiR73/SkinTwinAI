from fastapi import APIRouter, Depends, HTTPException
from app.database import db
from app.auth.dependencies import get_current_user

router = APIRouter(prefix="/privacy", tags=["Privacy & Data Management"])

@router.get("/export")
async def export_user_data(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    
    user_info = {
        "id": user_id,
        "name": current_user["name"],
        "email": current_user["email"],
        "created_at": current_user.get("created_at")
    }
    
    profile = db.skin_profiles.find_one({"user_id": user_id}) or {}
    observations = db.skin_observations.find({"user_id": user_id}) or []
    products = db.products.find({"user_id": user_id}) or []
    routine = db.routines.find_one({"user_id": user_id}) or {}
    insights = db.ai_insights.find({"user_id": user_id}) or []
    
    return {
        "export_metadata": {
            "version": "1.0",
            "exported_at": "2026-08-17T12:00:00Z",
            "system": "SkinTwin AI"
        },
        "user": user_info,
        "skin_profile": profile,
        "skin_observations": observations,
        "products": products,
        "routine": routine,
        "ai_insights": insights
    }

@router.delete("/observations")
async def delete_all_observations(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    res = db.skin_observations.delete_many({"user_id": user_id})
    return {"message": f"Successfully deleted {res.deleted_count} observations and associated image records."}

@router.delete("/account")
async def delete_user_account(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    db.users.delete_one({"_id": user_id})
    db.skin_profiles.delete_many({"user_id": user_id})
    db.skin_observations.delete_many({"user_id": user_id})
    db.products.delete_many({"user_id": user_id})
    db.routines.delete_many({"user_id": user_id})
    db.ai_insights.delete_many({"user_id": user_id})
    return {"message": "User account and all associated SkinTwin data permanently deleted."}
