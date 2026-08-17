from fastapi import APIRouter, Depends
from app.auth.dependencies import get_optional_user
from app.safety.safety_engine import SafetyEngine
from app.schemas.all_schemas import SafetyCheckRequest, SafetyCheckResponse

router = APIRouter(prefix="/safety", tags=["Safety Engine"])

@router.post("/check", response_model=SafetyCheckResponse)
async def check_safety(
    req: SafetyCheckRequest,
    current_user: dict = Depends(get_optional_user)
):
    user_profile = None
    if current_user:
        from app.database import db
        user_profile = db.skin_profiles.find_one({"user_id": str(current_user["_id"])})

    response = SafetyEngine.validate_all(
        user_profile=user_profile,
        routine=req.routine,
        products=req.products,
        ai_text=req.text_content
    )
    return response
