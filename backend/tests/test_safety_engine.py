import pytest
from app.safety.safety_engine import SafetyEngine

def test_safety_001_sensitivity_conflict():
    user_profile = {
        "sensitivities": ["Niacinamide", "Fragrance"]
    }
    products = [
        {
            "name": "Brightening Serum",
            "ingredients": ["Water", "Niacinamide", "Glycerin"]
        }
    ]
    res = SafetyEngine.validate_all(user_profile=user_profile, products=products)
    assert res.overall_safe is False
    assert any(r.rule_id == "SAFETY-001" and not r.passed for r in res.rule_results)
    assert len(res.warnings) > 0

def test_safety_003_medical_replacement():
    raw_ai_text = "You have acne and you have eczema, but this product will cure your condition."
    sanitized = SafetyEngine.sanitize_ai_output(raw_ai_text)
    assert "You have acne" not in sanitized
    assert "you have eczema" not in sanitized
    assert "will cure" not in sanitized
    assert "visible blemishes were observed" in sanitized
    assert "SkinTwin AI provides general skincare information" in sanitized

def test_safety_006_sunscreen_warning_with_retinoid():
    routine = {
        "morning": [{"step_name": "Cleanser"}, {"step_name": "Moisturizer"}],
        "night": [{"step_name": "Retinol Serum"}]
    }
    products = [
        {"name": "Retinol 0.5%", "ingredients": ["Retinol", "Squalane"]}
    ]
    res = SafetyEngine.validate_all(routine=routine, products=products)
    assert any(r.rule_id == "SAFETY-006" and not r.passed for r in res.rule_results)
