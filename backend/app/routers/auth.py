import uuid
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from app.database import db
from app.auth.security import verify_password, get_password_hash, create_access_token
from app.auth.dependencies import get_current_user
from app.schemas.all_schemas import UserRegister, UserLogin, UserOut, Token

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=Token)
async def register(user_in: UserRegister):
    existing = db.users.find_one({"email": user_in.email.lower()})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email already exists"
        )
        
    user_id = str(uuid.uuid4())
    now_str = datetime.now(timezone.utc).isoformat() + "Z"
    
    user_doc = {
        "_id": user_id,
        "name": user_in.name,
        "email": user_in.email.lower(),
        "password_hash": get_password_hash(user_in.password),
        "created_at": now_str
    }
    db.users.insert_one(user_doc)
    
    # Initialize blank skin profile
    default_profile = {
        "_id": f"prof_{user_id}",
        "user_id": user_id,
        "skin_information": {
            "skin_type": "combination",
            "primary_concerns": ["general maintenance"],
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
    db.skin_profiles.insert_one(default_profile)
    
    # Initialize empty routine
    default_routine = {
        "_id": f"rout_{user_id}",
        "user_id": user_id,
        "morning": [],
        "night": [],
        "updated_at": now_str
    }
    db.routines.insert_one(default_routine)
    
    access_token = create_access_token(data={"sub": user_id, "email": user_doc["email"]})
    user_out = UserOut(id=user_id, name=user_doc["name"], email=user_doc["email"], created_at=now_str)
    
    return Token(access_token=access_token, token_type="bearer", user=user_out)

@router.post("/login", response_model=Token)
async def login(user_in: UserLogin):
    user = db.users.find_one({"email": user_in.email.lower()})
    if not user or not verify_password(user_in.password, user.get("password_hash", "")):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
        
    access_token = create_access_token(data={"sub": user["_id"], "email": user["email"]})
    user_out = UserOut(
        id=str(user["_id"]),
        name=user["name"],
        email=user["email"],
        created_at=user.get("created_at")
    )
    return Token(access_token=access_token, token_type="bearer", user=user_out)

@router.get("/me", response_model=UserOut)
async def get_current_user_profile(current_user: dict = Depends(get_current_user)):
    return UserOut(
        id=str(current_user["_id"]),
        name=current_user["name"],
        email=current_user["email"],
        created_at=current_user.get("created_at")
    )

@router.post("/logout")
async def logout(current_user: dict = Depends(get_current_user)):
    return {"message": "Successfully logged out"}
