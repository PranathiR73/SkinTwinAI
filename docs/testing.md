# Testing Suite & Quality Assurance

SkinTwin AI includes automated unit, integration, and AI safety tests across both the backend and frontend.

## 1. Backend Automated Tests (Pytest)
Run the backend test suite:
```powershell
$env:PYTHONPATH='backend'
python -m pytest backend/tests/ -v
```

### Test Coverage Summary
- `test_auth.py`:
  - `test_health_check`: Verifies `/api/health` status.
  - `test_login_demo_user`: Verifies 1-click authentication with demo user Pranathi.
  - `test_register_and_get_me`: Validates user registration, password hashing, and JWT bearer token authorization.
- `test_safety_engine.py`:
  - `test_safety_001_sensitivity_conflict`: Confirms sensitivity allergen cross-check flags conflicts accurately.
  - `test_safety_003_medical_replacement`: Verifies that diagnostic terms (e.g. "acne", "cure") are intercepted and rewritten.
  - `test_safety_006_sunscreen_warning_with_retinoid`: Verifies photosensitizing active SPF checks.
- `test_skin_analysis.py`:
  - `test_image_quality_check_on_valid_canvas`: Verifies 5-point quality validation on simulated skin captures.
  - `test_skin_analysis_non_diagnostic_characteristics`: Ensures output adheres to observable characteristics without diagnostic terms.
- `test_rag.py`:
  - `test_rag_ingestion_and_retrieval`: Validates document parsing, chunking, and similarity query ranking.

## 2. Frontend Build Verification
Run TypeScript validation and production bundling:
```bash
cd frontend
npm run build
```
Generates clean optimized production assets in `frontend/dist/`.
