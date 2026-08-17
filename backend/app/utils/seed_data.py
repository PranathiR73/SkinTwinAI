import os
from datetime import datetime
from PIL import Image, ImageDraw
from app.database import db
from app.auth.security import get_password_hash
from app.config import settings

DEMO_USER_ID = "user-demo-pranathi-01"

def create_sample_skin_image(filename: str, tone_color: tuple, spot_intensity: int) -> str:
    """Generates a realistic neutral skin sample image for visual comparison."""
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    file_path = os.path.join(settings.UPLOAD_DIR, filename)
    
    # Create 400x400 skin tone canvas
    img = Image.new("RGB", (400, 400), color=tone_color)
    draw = ImageDraw.Draw(img)
    
    # Soft face oval silhouette
    draw.ellipse([70, 40, 330, 360], fill=(tone_color[0]+12, tone_color[1]+8, tone_color[2]+5))
    
    # Cheeks warmth
    draw.ellipse([90, 180, 170, 260], fill=(tone_color[0]+20, tone_color[1]-5, tone_color[2]-5))
    draw.ellipse([230, 180, 310, 260], fill=(tone_color[0]+20, tone_color[1]-5, tone_color[2]-5))
    
    # Spots based on spot_intensity
    if spot_intensity > 0:
        for offset in range(spot_intensity):
            x = 130 + (offset * 35) % 140
            y = 170 + (offset * 25) % 100
            draw.ellipse([x, y, x + 6, y + 6], fill=(tone_color[0]-15, tone_color[1]-20, tone_color[2]-20))
            
    img.save(file_path, "JPEG")
    return f"/uploads/{filename}"

def seed_database():
    """Seeds the demo user Pranathi with realistic longitudinal skincare data."""
    # 1. Create sample observation images
    img1_url = create_sample_skin_image("obs_aug01_baseline.jpg", (228, 195, 175), spot_intensity=6)
    img2_url = create_sample_skin_image("obs_aug08_week2.jpg", (232, 202, 184), spot_intensity=3)
    img3_url = create_sample_skin_image("obs_aug17_week4.jpg", (236, 208, 192), spot_intensity=1)
    
    # 2. Seed User
    demo_user = {
        "_id": DEMO_USER_ID,
        "name": "Pranathi",
        "email": "pranathi@example.com",
        "password_hash": get_password_hash("password123"),
        "created_at": "2026-08-01T09:00:00Z"
    }
    db.users.delete_one({"_id": DEMO_USER_ID})
    db.users.insert_one(demo_user)
    
    # 3. Seed Skin Profile
    demo_profile = {
        "_id": f"prof_{DEMO_USER_ID}",
        "user_id": DEMO_USER_ID,
        "skin_information": {
            "skin_type": "combination",
            "primary_concerns": ["apparent dryness", "visible redness", "mild blemishes"],
            "climate": "temperate",
            "sun_exposure_level": "moderate",
            "makeup_frequency": "occasional"
        },
        "preferences": {
            "routine_complexity": "balanced",
            "explanation_style": "detailed",
            "fragrance_free_only": True,
            "vegan_only": False
        },
        "sensitivities": ["Synthetic Fragrance", "High-Strength Essential Oils"],
        "updated_at": "2026-08-17T09:30:00Z"
    }
    db.skin_profiles.delete_one({"user_id": DEMO_USER_ID})
    db.skin_profiles.insert_one(demo_profile)
    
    # 4. Seed Products
    demo_products = [
        {
            "_id": "prod_01",
            "user_id": DEMO_USER_ID,
            "name": "Hydrating Gentle Foaming Cleanser",
            "brand": "CeraVitals",
            "category": "Cleanser",
            "ingredients": ["Water", "Glycerin", "Ceramides", "Hyaluronic Acid", "Panthenol"],
            "used_in": ["morning", "night"],
            "created_at": "2026-08-01T10:00:00Z"
        },
        {
            "_id": "prod_02",
            "user_id": DEMO_USER_ID,
            "name": "Niacinamide 5% + Zinc PCA Serum",
            "brand": "DermPair",
            "category": "Serum",
            "ingredients": ["Water", "Niacinamide", "Zinc PCA", "Hyaluronic Acid"],
            "used_in": ["morning"],
            "created_at": "2026-08-01T10:05:00Z"
        },
        {
            "_id": "prod_03",
            "user_id": DEMO_USER_ID,
            "name": "Ceramide Barrier Defense Cream",
            "brand": "BioSkin Labs",
            "category": "Moisturizer",
            "ingredients": ["Water", "Ceramide NP", "Ceramide AP", "Squalane", "Glycerin", "Cholesterol"],
            "used_in": ["morning", "night"],
            "created_at": "2026-08-01T10:10:00Z"
        },
        {
            "_id": "prod_04",
            "user_id": DEMO_USER_ID,
            "name": "Invisible Daily Mineral Sunscreen SPF 50+",
            "brand": "SolShade",
            "category": "Sunscreen",
            "ingredients": ["Zinc Oxide", "Titanium Dioxide", "Centella Asiatica", "Squalane", "Tocopherol"],
            "used_in": ["morning"],
            "created_at": "2026-08-01T10:15:00Z"
        },
        {
            "_id": "prod_05",
            "user_id": DEMO_USER_ID,
            "name": "BHA 2% Pore Clarifying Exfoliant",
            "brand": "PoreBalance",
            "category": "Treatment",
            "ingredients": ["Salicylic Acid", "Green Tea Extract", "Panthenol", "Glycerin"],
            "used_in": ["night"],
            "created_at": "2026-08-01T10:20:00Z"
        }
    ]
    db.products.delete_many({"user_id": DEMO_USER_ID})
    for p in demo_products:
        db.products.insert_one(p)

    # 5. Seed Routine
    demo_routine = {
        "_id": f"rout_{DEMO_USER_ID}",
        "user_id": DEMO_USER_ID,
        "morning": [
            {
                "step_number": 1,
                "step_name": "Gentle Cleanser",
                "product_id": "prod_01",
                "product_name": "Hydrating Gentle Foaming Cleanser",
                "category": "Cleanser",
                "instructions": "Wash face with lukewarm water, gently pat dry.",
                "frequency": "daily"
            },
            {
                "step_number": 2,
                "step_name": "Antioxidant & Barrier Serum",
                "product_id": "prod_02",
                "product_name": "Niacinamide 5% + Zinc PCA Serum",
                "category": "Serum",
                "instructions": "Apply 3-4 drops onto slightly damp skin.",
                "frequency": "daily"
            },
            {
                "step_number": 3,
                "step_name": "Barrier Moisturizer",
                "product_id": "prod_03",
                "product_name": "Ceramide Barrier Defense Cream",
                "category": "Moisturizer",
                "instructions": "Smooth evenly to lock in hydration.",
                "frequency": "daily"
            },
            {
                "step_number": 4,
                "step_name": "Daily Mineral SPF 50+",
                "product_id": "prod_04",
                "product_name": "Invisible Daily Mineral Sunscreen SPF 50+",
                "category": "Sunscreen",
                "instructions": "Apply generously across face and neck before UV exposure.",
                "frequency": "daily"
            }
        ],
        "night": [
            {
                "step_number": 1,
                "step_name": "Gentle Cleanser",
                "product_id": "prod_01",
                "product_name": "Hydrating Gentle Foaming Cleanser",
                "category": "Cleanser",
                "instructions": "Thoroughly remove daily impurities.",
                "frequency": "daily"
            },
            {
                "step_number": 2,
                "step_name": "BHA Clarifying Treatment",
                "product_id": "prod_05",
                "product_name": "BHA 2% Pore Clarifying Exfoliant",
                "category": "Treatment",
                "instructions": "Apply a thin layer 2-3 nights per week to clarify pores.",
                "frequency": "2-3x_week"
            },
            {
                "step_number": 3,
                "step_name": "Ceramide Night Cream",
                "product_id": "prod_03",
                "product_name": "Ceramide Barrier Defense Cream",
                "category": "Moisturizer",
                "instructions": "Replenish lipids during nocturnal recovery.",
                "frequency": "daily"
            }
        ],
        "updated_at": "2026-08-17T09:45:00Z"
    }
    db.routines.delete_one({"user_id": DEMO_USER_ID})
    db.routines.insert_one(demo_routine)

    # 6. Seed Longitudinal Observations (Aug 1, Aug 8, Aug 17)
    demo_observations = [
        {
            "_id": "obs_01",
            "user_id": DEMO_USER_ID,
            "image_url": img1_url,
            "quality_score": 84,
            "quality_details": {"resolution_ok": True, "lighting_ok": True, "blur_ok": True, "face_visible": True},
            "characteristics": [
                {"name": "dryness", "observation": "moderate apparent dryness", "confidence": 0.76, "grade": "moderate", "description": "Slight surface flaking observed around cheeks."},
                {"name": "redness", "observation": "some visible redness", "confidence": 0.80, "grade": "moderate", "description": "Mild flushed tone in central cheek areas."},
                {"name": "oiliness", "observation": "moderate apparent sheen", "confidence": 0.72, "grade": "moderate", "description": "Normal T-zone reflection."},
                {"name": "blemishes", "observation": "some visible blemishes", "confidence": 0.75, "grade": "moderate", "description": "A few localized spot markings visible."},
                {"name": "texture", "observation": "visible texture variations", "confidence": 0.71, "grade": "moderate", "description": "Standard combination skin texture."}
            ],
            "notes": "Baseline observation at start of new barrier routine.",
            "created_at": "2026-08-01T09:30:00Z"
        },
        {
            "_id": "obs_02",
            "user_id": DEMO_USER_ID,
            "image_url": img2_url,
            "quality_score": 88,
            "quality_details": {"resolution_ok": True, "lighting_ok": True, "blur_ok": True, "face_visible": True},
            "characteristics": [
                {"name": "dryness", "observation": "mild apparent dryness", "confidence": 0.74, "grade": "low", "description": "Noticeable improvement in surface moisture retention."},
                {"name": "redness", "observation": "some visible redness", "confidence": 0.76, "grade": "moderate", "description": "Cheek redness appears calmer."},
                {"name": "oiliness", "observation": "balanced surface reflection", "confidence": 0.75, "grade": "low", "description": "T-zone shine is well-balanced."},
                {"name": "blemishes", "observation": "few visible blemishes", "confidence": 0.72, "grade": "low", "description": "Blemish marks appear less pronounced."},
                {"name": "texture", "observation": "moderate texture variability", "confidence": 0.68, "grade": "moderate", "description": "Texture smoothing observed."}
            ],
            "notes": "Week 2 check-in. Skin feeling much calmer after adding ceramides.",
            "created_at": "2026-08-08T09:30:00Z"
        },
        {
            "_id": "obs_03",
            "user_id": DEMO_USER_ID,
            "image_url": img3_url,
            "quality_score": 92,
            "quality_details": {"resolution_ok": True, "lighting_ok": True, "blur_ok": True, "face_visible": True},
            "characteristics": [
                {"name": "dryness", "observation": "minimal apparent dryness", "confidence": 0.81, "grade": "low", "description": "Smooth, well-hydrated surface appearance."},
                {"name": "redness", "observation": "minimal visible redness", "confidence": 0.84, "grade": "low", "description": "Even, calm skin tone with minimal flushing."},
                {"name": "oiliness", "observation": "balanced surface reflection", "confidence": 0.82, "grade": "low", "description": "Harmonious hydration balance."},
                {"name": "blemishes", "observation": "few to no visible blemishes", "confidence": 0.83, "grade": "low", "description": "Clear and uniform surface clarity."},
                {"name": "texture", "observation": "smooth and even-looking tone", "confidence": 0.85, "grade": "low", "description": "Uniform surface texture throughout."}
            ],
            "notes": "Week 4 check-in. Excellent progress with consistent morning SPF and night ceramide repair.",
            "created_at": "2026-08-17T09:30:00Z"
        }
    ]
    db.skin_observations.delete_many({"user_id": DEMO_USER_ID})
    for obs in demo_observations:
        db.skin_observations.insert_one(obs)

    # 7. Seed AI Insight
    demo_insight = {
        "_id": "ins_01",
        "user_id": DEMO_USER_ID,
        "type": "routine_review",
        "question": "Analyze my AM/PM skincare synergy and active ingredient safety.",
        "response": "Your routine achieves an optimal balance between antioxidant defense (AM Niacinamide + Sunscreen) and gentle barrier restoration (PM BHA + Ceramides). No fragrance sensitivities detected in selected products.",
        "sources": ["SkinTwin Knowledge Base: Barrier Health", "SkinTwin Knowledge Base: Routine Structuring"],
        "created_at": "2026-08-17T09:50:00Z"
    }
    db.ai_insights.delete_one({"user_id": DEMO_USER_ID})
    db.ai_insights.insert_one(demo_insight)
    
    print(f"[Seed] Successfully populated complete demo data for user: {demo_user['name']} ({demo_user['email']})")

if __name__ == "__main__":
    seed_database()
