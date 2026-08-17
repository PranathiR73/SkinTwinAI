import io
from PIL import Image, ImageStat
import numpy as np
from typing import Dict, Any, Tuple
from app.schemas.all_schemas import ImageQualityResult

class ImageQualityChecker:
    """
    Validates uploaded skin images for lighting, sharpness/blur, resolution, 
    and skin/face visibility before AI observation processing.
    """
    
    MIN_RESOLUTION = 200 # pixels
    MIN_BRIGHTNESS = 40.0 # 0-255
    MAX_BRIGHTNESS = 230.0 # 0-255
    MIN_SHARPNESS_VARIANCE = 45.0 # Laplacian / gradient energy

    @classmethod
    def check_image_bytes(cls, image_bytes: bytes) -> ImageQualityResult:
        try:
            image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
            return cls.check_pil_image(image)
        except Exception as e:
            return ImageQualityResult(
                quality_score=10,
                resolution_ok=False,
                lighting_ok=False,
                blur_ok=False,
                face_visible=False,
                can_analyze=False,
                feedback=f"Could not read image file format: {str(e)}"
            )

    @classmethod
    def check_pil_image(cls, image: Image.Image) -> ImageQualityResult:
        width, height = image.size
        resolution_ok = width >= cls.MIN_RESOLUTION and height >= cls.MIN_RESOLUTION
        
        # Calculate brightness and contrast using ImageStat
        gray = image.convert("L")
        stat = ImageStat.Stat(gray)
        mean_brightness = stat.mean[0]
        std_contrast = stat.stddev[0]
        
        lighting_ok = (cls.MIN_BRIGHTNESS <= mean_brightness <= cls.MAX_BRIGHTNESS) and (std_contrast >= 18.0)
        
        # Compute sharpness / blur score using gradient variance
        arr = np.array(gray, dtype=np.float32)
        gy, gx = np.gradient(arr)
        gradient_energy = np.mean(gx**2 + gy**2)
        blur_ok = gradient_energy >= cls.MIN_SHARPNESS_VARIANCE
        
        # Skin tone color distribution check for face/skin visibility
        rgb_arr = np.array(image, dtype=np.float32)
        r = rgb_arr[:, :, 0]
        g = rgb_arr[:, :, 1]
        b = rgb_arr[:, :, 2]
        
        # Simple generalized human skin chromatic rule in RGB
        # (R > G > B and (R - G) >= 10)
        skin_mask = (r > g) & (g > b) & ((r - g) >= 8) & (r > 60)
        skin_ratio = np.mean(skin_mask)
        face_visible = skin_ratio >= 0.15 # At least 15% skin pixels
        
        # Composite score calculation (0 to 100)
        score_res = 25 if resolution_ok else max(5, int((min(width, height) / cls.MIN_RESOLUTION) * 25))
        
        # Lighting subscore
        if lighting_ok:
            score_light = 25
        elif mean_brightness < cls.MIN_BRIGHTNESS:
            score_light = int((mean_brightness / cls.MIN_BRIGHTNESS) * 20)
        else:
            score_light = int(max(0, 25 - ((mean_brightness - cls.MAX_BRIGHTNESS) / 25) * 10))
            
        # Sharpness subscore
        score_blur = 25 if blur_ok else int(min(24, (gradient_energy / cls.MIN_SHARPNESS_VARIANCE) * 25))
        
        # Skin/face visibility subscore
        score_face = 25 if face_visible else int(min(24, (skin_ratio / 0.15) * 25))
        
        quality_score = int(score_res + score_light + score_blur + score_face)
        quality_score = max(5, min(98, quality_score)) # clamp
        
        can_analyze = (quality_score >= 50) and resolution_ok and (face_visible or skin_ratio > 0.08)
        
        feedback_notes = []
        if not resolution_ok:
            feedback_notes.append("Image resolution is low. Try a higher resolution photo.")
        if not lighting_ok:
            if mean_brightness < cls.MIN_BRIGHTNESS:
                feedback_notes.append("Lighting is too dark.")
            elif mean_brightness > cls.MAX_BRIGHTNESS:
                feedback_notes.append("Lighting is overly bright/washed out.")
            else:
                feedback_notes.append("Lighting contrast is low.")
        if not blur_ok:
            feedback_notes.append("Image appears blurry. Hold camera steady.")
        if not face_visible:
            feedback_notes.append("Face or skin area is not clearly framed.")
            
        if can_analyze:
            feedback = "Image quality is sufficient for visible characteristics observation."
        else:
            feedback = "Image quality is insufficient for reliable observation. " + " ".join(feedback_notes)
            
        return ImageQualityResult(
            quality_score=quality_score,
            resolution_ok=resolution_ok,
            lighting_ok=lighting_ok,
            blur_ok=blur_ok,
            face_visible=face_visible,
            can_analyze=can_analyze,
            feedback=feedback
        )
