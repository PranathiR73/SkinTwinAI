# Database Architecture & Schemas (MongoDB)

SkinTwin AI uses a document-oriented MongoDB design across six primary collections:

## 1. `users`
Stores user identity, credentials, and account metadata.
```json
{
  "_id": "user-demo-pranathi-01",
  "name": "Pranathi",
  "email": "pranathi@example.com",
  "password_hash": "$2b$12$...",
  "created_at": "2026-08-01T09:00:00Z"
}
```

## 2. `skin_profiles`
Stores the dynamic baseline context for the user's digital twin.
```json
{
  "_id": "prof_user-demo-pranathi-01",
  "user_id": "user-demo-pranathi-01",
  "skin_information": {
    "skin_type": "combination",
    "primary_concerns": ["apparent dryness", "visible redness"],
    "climate": "temperate",
    "sun_exposure_level": "moderate",
    "makeup_frequency": "occasional"
  },
  "preferences": {
    "routine_complexity": "balanced",
    "explanation_style": "detailed",
    "fragrance_free_only": true,
    "vegan_only": false
  },
  "sensitivities": ["Synthetic Fragrance", "High-Strength Essential Oils"],
  "updated_at": "2026-08-17T09:30:00Z"
}
```

## 3. `skin_observations`
Chronological visual check-in points capturing observable characteristics over time.
```json
{
  "_id": "obs_01",
  "user_id": "user-demo-pranathi-01",
  "image_url": "/uploads/obs_aug01_baseline.jpg",
  "quality_score": 84,
  "quality_details": {
    "resolution_ok": true,
    "lighting_ok": true,
    "blur_ok": true,
    "face_visible": true
  },
  "characteristics": [
    {
      "name": "dryness",
      "observation": "moderate apparent dryness",
      "confidence": 0.76,
      "grade": "moderate",
      "description": "Slight surface flaking observed around cheeks."
    }
  ],
  "notes": "Baseline observation at start of new barrier routine.",
  "created_at": "2026-08-01T09:30:00Z"
}
```

## 4. `products`
User's personal skincare shelf and formulation ingredients.
```json
{
  "_id": "prod_01",
  "user_id": "user-demo-pranathi-01",
  "name": "Hydrating Gentle Foaming Cleanser",
  "brand": "CeraVitals",
  "category": "Cleanser",
  "ingredients": ["Water", "Glycerin", "Ceramides", "Hyaluronic Acid", "Panthenol"],
  "used_in": ["morning", "night"],
  "image_url": null,
  "created_at": "2026-08-01T10:00:00Z"
}
```

## 5. `routines`
Active AM and PM routine configurations with step ordering and instructions.
```json
{
  "_id": "rout_user-demo-pranathi-01",
  "user_id": "user-demo-pranathi-01",
  "morning": [
    {
      "step_number": 1,
      "step_name": "Gentle Cleanser",
      "product_id": "prod_01",
      "product_name": "Hydrating Gentle Foaming Cleanser",
      "category": "Cleanser",
      "instructions": "Wash face with lukewarm water, gently pat dry.",
      "frequency": "daily"
    }
  ],
  "night": [],
  "updated_at": "2026-08-17T09:45:00Z"
}
```

## 6. `ai_insights`
Persistent log of grounded routine reviews, progress reports, and inquiries.
```json
{
  "_id": "ins_01",
  "user_id": "user-demo-pranathi-01",
  "type": "routine_review",
  "question": "Analyze my AM/PM skincare synergy and active ingredient safety.",
  "response": "Your routine achieves an optimal balance...",
  "sources": ["SkinTwin Knowledge Base: Barrier Health"],
  "created_at": "2026-08-17T09:50:00Z"
}
```
