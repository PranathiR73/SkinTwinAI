import pytest
from PIL import Image
import io
from app.vision.quality_check import ImageQualityChecker
from app.vision.skin_analysis import SkinAnalysisModel

def test_image_quality_check_on_valid_canvas():
    from PIL import ImageDraw
    # Create 300x300 simulated skin canvas with facial region and contrast
    img = Image.new("RGB", (300, 300), color=(225, 190, 170))
    draw = ImageDraw.Draw(img)
    draw.ellipse([50, 40, 250, 260], fill=(235, 195, 178))
    draw.ellipse([80, 120, 140, 180], fill=(240, 185, 175))
    draw.ellipse([160, 120, 220, 180], fill=(240, 185, 175))
    draw.rectangle([100, 140, 200, 220], outline=(180, 140, 120))
    
    buf = io.BytesIO()
    img.save(buf, format="JPEG")
    img_bytes = buf.getvalue()
    
    result = ImageQualityChecker.check_image_bytes(img_bytes)
    assert result.resolution_ok is True
    assert result.quality_score >= 50
    assert result.can_analyze is True

def test_skin_analysis_non_diagnostic_characteristics():
    img = Image.new("RGB", (300, 300), color=(220, 180, 160))
    buf = io.BytesIO()
    img.save(buf, format="JPEG")
    img_bytes = buf.getvalue()
    
    characteristics = SkinAnalysisModel.analyze(img_bytes)
    assert len(characteristics) >= 4
    names = [c.name for c in characteristics]
    assert "dryness" in names
    assert "redness" in names
    
    # Confirm strictly non-diagnostic phrasing
    for c in characteristics:
        assert "acne" not in c.observation.lower()
        assert "disease" not in c.observation.lower()
        assert c.confidence > 0.0
