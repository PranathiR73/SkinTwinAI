from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field, EmailStr
from datetime import datetime

# --- Auth Schemas ---
class UserRegister(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=6)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: str
    name: str
    email: str
    created_at: Optional[str] = None

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

# --- Skin Profile Schemas ---
class SkinInformation(BaseModel):
    skin_type: Optional[str] = "combination" # dry, oily, combination, normal, sensitive
    primary_concerns: List[str] = []
    climate: Optional[str] = "temperate"
    sun_exposure_level: Optional[str] = "moderate"
    makeup_frequency: Optional[str] = "occasional"

class Preferences(BaseModel):
    routine_complexity: Optional[str] = "balanced" # minimal, balanced, comprehensive
    explanation_style: Optional[str] = "detailed" # concise, detailed, scientific
    fragrance_free_only: bool = False
    vegan_only: bool = False

class SkinProfileUpdate(BaseModel):
    skin_information: Optional[SkinInformation] = None
    preferences: Optional[Preferences] = None
    sensitivities: Optional[List[str]] = []

class SkinProfileOut(BaseModel):
    id: str
    user_id: str
    skin_information: SkinInformation
    preferences: Preferences
    sensitivities: List[str]
    updated_at: str

# --- Skin Observation & Vision Schemas ---
class ImageQualityResult(BaseModel):
    quality_score: int
    resolution_ok: bool
    lighting_ok: bool
    blur_ok: bool
    face_visible: bool
    can_analyze: bool
    feedback: str

class VisibleCharacteristic(BaseModel):
    name: str
    observation: str
    confidence: float
    grade: str # low, moderate, prominent
    description: str

class SkinObservationCreate(BaseModel):
    image_data: Optional[str] = None
    notes: Optional[str] = ""

class SkinObservationOut(BaseModel):
    id: str
    user_id: str
    image_url: str
    quality_score: int
    quality_details: Dict[str, Any]
    characteristics: List[VisibleCharacteristic]
    created_at: str
    notes: Optional[str] = ""

# --- Product Schemas ---
class ProductCreate(BaseModel):
    name: str
    brand: str
    category: str # Cleanser, Toner, Serum, Treatment, Moisturizer, Sunscreen, Exfoliant, Mask
    ingredients: List[str] = []
    used_in: List[str] = ["morning", "night"] # morning, night
    image_url: Optional[str] = None
    notes: Optional[str] = None

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    brand: Optional[str] = None
    category: Optional[str] = None
    ingredients: Optional[List[str]] = None
    used_in: Optional[List[str]] = None
    image_url: Optional[str] = None
    notes: Optional[str] = None

class ProductOut(BaseModel):
    id: str
    user_id: str
    name: str
    brand: str
    category: str
    ingredients: List[str]
    used_in: List[str]
    image_url: Optional[str] = None
    notes: Optional[str] = None
    created_at: str

# --- Routine Schemas ---
class RoutineStep(BaseModel):
    step_number: int
    step_name: str
    product_id: Optional[str] = None
    product_name: Optional[str] = None
    category: Optional[str] = None
    instructions: Optional[str] = None
    frequency: Optional[str] = "daily" # daily, 2-3x_week, alternate_days

class RoutineUpdate(BaseModel):
    morning: List[RoutineStep] = []
    night: List[RoutineStep] = []

class RoutineOut(BaseModel):
    id: str
    user_id: str
    morning: List[RoutineStep]
    night: List[RoutineStep]
    updated_at: str

# --- Ingredient Extraction & Explanation Schemas ---
class IngredientExtractRequest(BaseModel):
    raw_text: Optional[str] = None
    image_data: Optional[str] = None

class IngredientDetail(BaseModel):
    name: str
    general_role: str
    routine_relevance: str
    sensitivity_considerations: str
    known_compatibilities: List[str] = []
    known_cautions: List[str] = []
    source_grounded: bool = True

class IngredientExtractResponse(BaseModel):
    detected_count: int
    raw_ingredients: List[str]
    detailed_analysis: List[IngredientDetail]
    disclaimer: str

class IngredientExplainRequest(BaseModel):
    ingredient_name: str

# --- AI & RAG Schemas ---
class AIRoutineReviewResponse(BaseModel):
    summary: str
    what_looks_good: List[str]
    potential_considerations: List[str]
    safety_notes: List[str]
    suggested_adjustments: List[str]
    sources: List[str]
    confidence: str # high, moderate, provisional
    disclaimer: str

class AIRoutineOptimizeResponse(BaseModel):
    summary: str
    morning_routine: List[RoutineStep]
    night_routine: List[RoutineStep]
    optimization_rationale: List[str]
    safety_notes: List[str]
    sources: List[str]
    disclaimer: str

class AIProgressReportRequest(BaseModel):
    observation_ids: Optional[List[str]] = None

class AIProgressReportResponse(BaseModel):
    summary: str
    trends: List[Dict[str, Any]]
    key_observations: List[str]
    routine_correlation_note: str
    lighting_caveat: str
    disclaimer: str

class AIChatMessage(BaseModel):
    role: str # user, assistant, system
    content: str
    timestamp: Optional[str] = None
    sources: Optional[List[str]] = []

class AIChatRequest(BaseModel):
    message: str
    history: List[AIChatMessage] = []

class AIChatResponse(BaseModel):
    response: str
    sources: List[str]
    safety_validated: bool
    flags_triggered: List[str] = []
    disclaimer: str

class RAGQueryRequest(BaseModel):
    query: str
    top_k: int = 4
    category: Optional[str] = None

class RAGDocumentChunk(BaseModel):
    document_id: str
    title: str
    category: str
    content: str
    source: str
    score: float

class RAGQueryResponse(BaseModel):
    query: str
    results: List[RAGDocumentChunk]

# --- Safety Engine Schemas ---
class SafetyRuleResult(BaseModel):
    rule_id: str
    name: str
    passed: bool
    severity: str # info, warning, critical
    message: str
    details: Optional[Dict[str, Any]] = None

class SafetyCheckRequest(BaseModel):
    routine: Optional[Dict[str, Any]] = None
    products: Optional[List[Dict[str, Any]]] = None
    text_content: Optional[str] = None

class SafetyCheckResponse(BaseModel):
    overall_safe: bool
    safety_score: int
    rule_results: List[SafetyRuleResult]
    warnings: List[str]
    recommendations: List[str]
    disclaimer: str
