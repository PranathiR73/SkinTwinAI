from typing import Dict, Any, List
from app.schemas.all_schemas import SafetyRuleResult

# Dictionary of photosensitizing actives requiring daytime SPF
PHOTOSENSITIZING_ACTIVES = [
    "retinol", "retinoid", "retinal", "glycolic acid", "lactic acid", 
    "mandelic acid", "salicylic acid", "aha", "bha", "tretinoin"
]

# Prohibited medical diagnostic terms and non-diagnostic replacements
MEDICAL_REPLACEMENTS = {
    r'\byou have acne\b': 'visible blemishes were observed',
    r'\byou have severe acne\b': 'prominent visible blemishes were noted',
    r'\byou have eczema\b': 'apparent skin dryness and redness were detected',
    r'\byou have psoriasis\b': 'noticeable flaky texture characteristics were observed',
    r'\byou have a skin disease\b': 'visible characteristics were detected',
    r'\byour skin condition is cured\b': 'improvements in visible skin balance were noted',
    r'\bthis product will cure\b': 'this product may support visible improvement in',
    r'\byou don\'t need a dermatologist\b': 'consult a certified dermatologist for clinical evaluation'
}
