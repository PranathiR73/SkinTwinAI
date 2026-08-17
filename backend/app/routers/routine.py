from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from app.database import db
from app.auth.dependencies import get_current_user
from app.schemas.all_schemas import RoutineOut, RoutineUpdate, RoutineStep

router = APIRouter(prefix="/routine", tags=["Skincare Routine"])

@router.get("", response_model=RoutineOut)
async def get_routine(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    doc = db.routines.find_one({"user_id": user_id})
    if not doc:
        now_str = datetime.now(timezone.utc).isoformat() + "Z"
        doc = {
            "_id": f"rout_{user_id}",
            "user_id": user_id,
            "morning": [],
            "night": [],
            "updated_at": now_str
        }
        db.routines.insert_one(doc)

    morning_steps = [RoutineStep(**s) for s in doc.get("morning", [])]
    night_steps = [RoutineStep(**s) for s in doc.get("night", [])]

    return RoutineOut(
        id=str(doc["_id"]),
        user_id=doc["user_id"],
        morning=morning_steps,
        night=night_steps,
        updated_at=doc.get("updated_at", "")
    )

@router.post("", response_model=RoutineOut)
@router.put("", response_model=RoutineOut)
async def save_or_update_routine(
    routine_in: RoutineUpdate,
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    now_str = datetime.now(timezone.utc).isoformat() + "Z"

    morning_data = [s.model_dump() for s in routine_in.morning]
    night_data = [s.model_dump() for s in routine_in.night]

    update_payload = {
        "morning": morning_data,
        "night": night_data,
        "updated_at": now_str
    }

    db.routines.update_one(
        {"user_id": user_id},
        {"$set": update_payload},
        upsert=True
    )

    doc = db.routines.find_one({"user_id": user_id})
    return RoutineOut(
        id=str(doc["_id"]),
        user_id=doc["user_id"],
        morning=[RoutineStep(**s) for s in doc.get("morning", [])],
        night=[RoutineStep(**s) for s in doc.get("night", [])],
        updated_at=doc.get("updated_at", now_str)
    )

@router.delete("/{step_id}")
async def delete_routine_step(step_id: str, current_user: dict = Depends(get_current_user)):
    # Helper to clear routine
    user_id = str(current_user["_id"])
    now_str = datetime.now(timezone.utc).isoformat() + "Z"
    db.routines.update_one(
        {"user_id": user_id},
        {"$set": {"morning": [], "night": [], "updated_at": now_str}}
    )
    return {"message": "Routine steps reset successfully"}
