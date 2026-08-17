from typing import Dict, Any, List, Optional
from app.config import settings
from app.rag.rag_service import RAGService
from app.safety.safety_engine import SafetyEngine
from app.ai.provider_gemini import GeminiProvider
from app.ai.provider_mock import GroundedMockProvider
from app.schemas.all_schemas import (
    AIRoutineReviewResponse, AIRoutineOptimizeResponse,
    AIProgressReportResponse, AIChatResponse, AIChatMessage
)

class LLMService:
    """
    Provider-agnostic LLM Service layer.
    Orchestrates RAG retrieval, LLM generation, safety engine validation, and non-diagnostic filtering.
    """
    
    def __init__(self):
        self.gemini_provider = GeminiProvider()

    def generate_routine_review(
        self,
        user_profile: Dict[str, Any],
        routine: Dict[str, Any]
    ) -> AIRoutineReviewResponse:
        
        # Step 1: Retrieve RAG Knowledge
        skin_info = user_profile.get("skin_information", {})
        skin_type = skin_info.get("skin_type", "general")
        rag_docs = RAGService.retrieve(f"routine structure {skin_type} layering safety active ingredients", top_k=3)
        sources = RAGService.get_source_titles(rag_docs)
        
        # Step 2: Generate via Grounded / LLM Engine
        res = GroundedMockProvider.generate_routine_review(user_profile, routine, sources)
        
        # Step 3: Run Deterministic Safety Engine validation
        safety_check = SafetyEngine.validate_all(
            user_profile=user_profile,
            routine=routine,
            ai_text=res.summary
        )
        
        # Update notes with safety output
        if safety_check.warnings:
            res.safety_notes.extend(safety_check.warnings)
            
        res.summary = SafetyEngine.sanitize_ai_output(res.summary)
        return res

    def generate_routine_optimize(
        self,
        user_profile: Dict[str, Any],
        products: List[Dict[str, Any]]
    ) -> AIRoutineOptimizeResponse:
        
        rag_docs = RAGService.retrieve("streamlined routine layering order cleanser serum moisturizer sunscreen", top_k=3)
        sources = RAGService.get_source_titles(rag_docs)
        
        res = GroundedMockProvider.generate_routine_optimize(user_profile, products, sources)
        res.summary = SafetyEngine.sanitize_ai_output(res.summary)
        return res

    def generate_progress_report(
        self,
        observations: List[Dict[str, Any]],
        routine: Dict[str, Any]
    ) -> AIProgressReportResponse:
        
        rag_docs = RAGService.retrieve("skin progress barrier improvement visible changes timeline", top_k=2)
        sources = RAGService.get_source_titles(rag_docs)
        
        res = GroundedMockProvider.generate_progress_report(observations, routine, sources)
        res.summary = SafetyEngine.sanitize_ai_output(res.summary)
        return res

    def answer_chat(
        self,
        question: str,
        user_profile: Dict[str, Any],
        history: Optional[List[AIChatMessage]] = None
    ) -> AIChatResponse:
        
        # Retrieve grounded knowledge
        rag_docs = RAGService.retrieve(question, top_k=3)
        context = RAGService.build_context(rag_docs)
        sources = RAGService.get_source_titles(rag_docs)
        
        res = GroundedMockProvider.answer_chat_question(question, user_profile, context, sources)
        
        # Validate through safety engine
        safety_eval = SafetyEngine.validate_all(
            user_profile=user_profile,
            ai_text=res.response
        )
        
        res.response = SafetyEngine.sanitize_ai_output(res.response)
        res.safety_validated = safety_eval.overall_safe
        return res

llm_service = LLMService()
