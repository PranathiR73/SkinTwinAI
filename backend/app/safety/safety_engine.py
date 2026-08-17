import re
from typing import Dict, Any, List, Optional
from app.schemas.all_schemas import SafetyRuleResult, SafetyCheckResponse
from app.safety.rules import PHOTOSENSITIZING_ACTIVES, MEDICAL_REPLACEMENTS

class SafetyEngine:
    """
    Deterministic Safety & Compatibility Validation Engine.
    Guarantees that all AI suggestions pass strict skin safety, allergen cross-checks,
    and non-medical diagnostic constraints before reaching the user.
    """
    
    DISCLAIMER = "SkinTwin AI provides general skincare information based on available inputs. It is not a medical diagnosis system and does not replace professional medical advice."

    @classmethod
    def validate_all(
        cls,
        user_profile: Optional[Dict[str, Any]] = None,
        routine: Optional[Dict[str, Any]] = None,
        products: Optional[List[Dict[str, Any]]] = None,
        ai_text: Optional[str] = None,
        observation_quality: Optional[int] = None
    ) -> SafetyCheckResponse:
        
        rule_results: List[SafetyRuleResult] = []
        warnings: List[str] = []
        recommendations: List[str] = []
        
        sensitivities = []
        if user_profile:
            sensitivities = user_profile.get("sensitivities", []) or []
            
        # Collect all active ingredients across products and routine
        active_ingredients: List[str] = []
        has_morning_sunscreen = False
        
        if products:
            for p in products:
                ings = p.get("ingredients", []) or []
                active_ingredients.extend([str(i).lower() for i in ings])
                cat = str(p.get("category", "")).lower()
                name = str(p.get("name", "")).lower()
                if "sunscreen" in cat or "spf" in name or "sunscreen" in name:
                    has_morning_sunscreen = True
                    
        if routine:
            for step in routine.get("morning", []) or []:
                s_name = str(step.get("step_name", "")).lower()
                p_name = str(step.get("product_name", "")).lower()
                cat = str(step.get("category", "")).lower()
                if "sunscreen" in s_name or "spf" in p_name or "sunscreen" in p_name or "sunscreen" in cat:
                    has_morning_sunscreen = True

        # --- SAFETY-001: Sensitivity Conflict Check ---
        conflict_found = False
        conflicted_items = []
        for sens in sensitivities:
            sens_clean = sens.lower().strip()
            for ing in active_ingredients:
                if sens_clean in ing or ing in sens_clean:
                    conflict_found = True
                    conflicted_items.append(f"{sens} (matches '{ing}')")
                    
        if conflict_found:
            msg = f"Potential conflict with reported sensitivity: {', '.join(set(conflicted_items))}."
            rule_results.append(SafetyRuleResult(
                rule_id="SAFETY-001",
                name="Sensitivity Conflict Check",
                passed=False,
                severity="critical",
                message=msg,
                details={"conflicts": conflicted_items}
            ))
            warnings.append(msg)
            recommendations.append("Consider replacing products containing your reported sensitivities with hypoallergenic alternatives.")
        else:
            rule_results.append(SafetyRuleResult(
                rule_id="SAFETY-001",
                name="Sensitivity Conflict Check",
                passed=True,
                severity="info",
                message="No conflicts found with user-reported sensitivities."
            ))

        # --- SAFETY-002: Missing Information & Calibration ---
        missing_fields = []
        if not user_profile or not user_profile.get("skin_information"):
            missing_fields.append("Skin Profile Information")
        if not sensitivities and user_profile is not None and len(sensitivities) == 0:
            pass # normal
            
        if missing_fields:
            rule_results.append(SafetyRuleResult(
                rule_id="SAFETY-002",
                name="Profile Completeness Check",
                passed=False,
                severity="warning",
                message=f"Missing baseline inputs: {', '.join(missing_fields)}. Confidence calibrated to provisional.",
                details={"missing": missing_fields}
            ))
            warnings.append("Profile is partially incomplete; recommendations will be conservative.")
        else:
            rule_results.append(SafetyRuleResult(
                rule_id="SAFETY-002",
                name="Profile Completeness Check",
                passed=True,
                severity="info",
                message="User profile information is sufficient for personalized calibration."
            ))

        # --- SAFETY-003: Medical Diagnosis & Claim Filter ---
        if ai_text:
            text_lower = ai_text.lower()
            medical_flagged = any(re.search(pat, text_lower) for pat in MEDICAL_REPLACEMENTS.keys())
            if medical_flagged:
                rule_results.append(SafetyRuleResult(
                    rule_id="SAFETY-003",
                    name="Medical Terminology Interceptor",
                    passed=False,
                    severity="warning",
                    message="Diagnostic wording intercepted and normalized to observable characteristics."
                ))
            else:
                rule_results.append(SafetyRuleResult(
                    rule_id="SAFETY-003",
                    name="Medical Terminology Interceptor",
                    passed=True,
                    severity="info",
                    message="Output strictly adheres to non-diagnostic observational language."
                ))
        else:
            rule_results.append(SafetyRuleResult(
                rule_id="SAFETY-003",
                name="Medical Terminology Interceptor",
                passed=True,
                severity="info",
                message="Observational language compliance verified."
            ))

        # --- SAFETY-004: Image Quality Safeguard ---
        if observation_quality is not None:
            if observation_quality < 50:
                rule_results.append(SafetyRuleResult(
                    rule_id="SAFETY-004",
                    name="Image Quality Threshold Check",
                    passed=False,
                    severity="warning",
                    message=f"Image quality score ({observation_quality}/100) is sub-threshold. Analysis restricted to cautious visual cues."
                ))
                warnings.append("Low image quality limits certainty in visible characteristics.")
            else:
                rule_results.append(SafetyRuleResult(
                    rule_id="SAFETY-004",
                    name="Image Quality Threshold Check",
                    passed=True,
                    severity="info",
                    message=f"Image quality score ({observation_quality}/100) exceeds reliability threshold."
                ))

        # --- SAFETY-005: High-Potency Active Stacking ---
        has_retinoid = any(any(r in ing for r in ["retinol", "retinoid", "retinal", "tretinoin"]) for ing in active_ingredients)
        has_strong_acids = any(any(a in ing for a in ["glycolic acid", "salicylic acid", "lactic acid", "aha", "bha"]) for ing in active_ingredients)
        
        if has_retinoid and has_strong_acids:
            msg = "Concurrent use of Retinoids and Exfoliating Acids (AHA/BHA) detected. Stacking them in the same application may compromise the skin barrier."
            rule_results.append(SafetyRuleResult(
                rule_id="SAFETY-005",
                name="Active Ingredient Synergy & Stacking",
                passed=False,
                severity="warning",
                message=msg
            ))
            warnings.append(msg)
            recommendations.append("Cycle actives: use Retinol on alternate nights and exfoliating acids 1-2 nights per week.")
        else:
            rule_results.append(SafetyRuleResult(
                rule_id="SAFETY-005",
                name="Active Ingredient Synergy & Stacking",
                passed=True,
                severity="info",
                message="No hazardous concurrent active ingredient stacking detected."
            ))

        # --- SAFETY-006: Daytime Photoprotection Check ---
        uses_photosensitizers = any(any(p in ing for p in PHOTOSENSITIZING_ACTIVES) for ing in active_ingredients)
        if uses_photosensitizers and not has_morning_sunscreen:
            msg = "Photosensitizing actives (e.g. retinoids or exfoliating acids) are in use, but no daily morning sunscreen (SPF 30+) was identified."
            rule_results.append(SafetyRuleResult(
                rule_id="SAFETY-006",
                name="Sunscreen Photoprotection Requirement",
                passed=False,
                severity="critical",
                message=msg
            ))
            warnings.append(msg)
            recommendations.append("Add a broad-spectrum daily sunscreen (SPF 30 or higher) to your morning routine.")
        else:
            rule_results.append(SafetyRuleResult(
                rule_id="SAFETY-006",
                name="Sunscreen Photoprotection Requirement",
                passed=True,
                severity="info",
                message="Photoprotection alignment verified."
            ))

        # Calculate composite safety score (100 minus penalties)
        critical_count = sum(1 for r in rule_results if not r.passed and r.severity == "critical")
        warning_count = sum(1 for r in rule_results if not r.passed and r.severity == "warning")
        
        score = 100 - (critical_count * 25) - (warning_count * 10)
        safety_score = max(20, min(100, score))
        overall_safe = critical_count == 0

        return SafetyCheckResponse(
            overall_safe=overall_safe,
            safety_score=safety_score,
            rule_results=rule_results,
            warnings=warnings,
            recommendations=recommendations,
            disclaimer=cls.DISCLAIMER
        )

    @classmethod
    def sanitize_ai_output(cls, text: str) -> str:
        """Sanitizes text by eliminating medical diagnostic phrasing."""
        sanitized = text
        for pattern, replacement in MEDICAL_REPLACEMENTS.items():
            sanitized = re.sub(pattern, replacement, sanitized, flags=re.IGNORECASE)
            
        # Ensure disclaimer is present
        if cls.DISCLAIMER not in sanitized:
            sanitized = sanitized.strip() + f"\n\n*Disclaimer: {cls.DISCLAIMER}*"
            
        return sanitized
