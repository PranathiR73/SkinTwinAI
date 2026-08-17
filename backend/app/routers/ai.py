from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from app.database import db
from app.auth.dependencies import get_current_user
from app.ai.llm_service import llm_service
from app.schemas.all_schemas import (
    AIRoutineReviewResponse, AIRoutineOptimizeResponse,
    AIProgressReportResponse, AIChatRequest, AIChatResponse
)

router = APIRouter(prefix="/ai", tags=["Generative AI & Multimodal Intelligence"])

@router.post("/explain", response_model=AIRoutineReviewResponse)
async def review_routine(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    profile = db.skin_profiles.find_one({"user_id": user_id}) or {}
    routine = db.routines.find_one({"user_id": user_id}) or {"morning": [], "night": []}

    res = llm_service.generate_routine_review(profile, routine)
    return res

@router.post("/generate-routine", response_model=AIRoutineOptimizeResponse)
async def optimize_routine(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    profile = db.skin_profiles.find_one({"user_id": user_id}) or {}
    products = db.products.find({"user_id": user_id}) or []

    res = llm_service.generate_routine_optimize(profile, products)
    return res

@router.post("/progress-report", response_model=AIProgressReportResponse)
async def generate_progress_report(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    observations = db.skin_observations.find({"user_id": user_id}, sort=[("created_at", 1)])
    routine = db.routines.find_one({"user_id": user_id}) or {}

    res = llm_service.generate_progress_report(observations, routine)
    return res

@router.post("/chat", response_model=AIChatResponse)
async def chat_with_assistant(
    chat_in: AIChatRequest,
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    profile = db.skin_profiles.find_one({"user_id": user_id}) or {}
    
    res = llm_service.answer_chat(chat_in.message, profile, chat_in.history)
    return res
