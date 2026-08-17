import json
import os
from typing import Dict, Any, List, Optional
from app.config import settings
from app.schemas.all_schemas import (
    AIRoutineReviewResponse, AIRoutineOptimizeResponse,
    AIProgressReportResponse, AIChatResponse, RoutineStep
)
from app.safety.safety_engine import SafetyEngine

class GeminiProvider:
    """
    Integration with Google Gemini API using google-generativeai.
    """
    
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.LLM_API_KEY or os.environ.get("GEMINI_API_KEY")
        self._model = None
        if self.api_key:
            try:
                import google.generativeai as genai
                genai.configure(api_key=self.api_key)
                self._model = genai.GenerativeModel(settings.LLM_MODEL or "gemini-1.5-flash")
            except Exception as e:
                print(f"[GeminiProvider] Initialization notice: {e}")

    @property
    def is_available(self) -> bool:
        return bool(self._model is not None and self.api_key)

    def generate(self, prompt: str, system_instruction: Optional[str] = None) -> str:
        if not self.is_available:
            raise RuntimeError("Gemini API not configured")
        response = self._model.generate_content(prompt)
        return response.text
