import os
import uuid
import base64
from typing import Tuple
from app.config import settings

def save_uploaded_image(file_bytes: bytes, filename: str = "upload.jpg") -> str:
    """Saves image bytes to upload directory and returns relative image path."""
    ext = os.path.splitext(filename)[1] or ".jpg"
    unique_filename = f"img_{uuid.uuid4().hex[:12]}{ext}"
    target_path = os.path.join(settings.UPLOAD_DIR, unique_filename)
    
    with open(target_path, "wb") as f:
        f.write(file_bytes)
        
    return f"/uploads/{unique_filename}"

def save_base64_image(base64_str: str) -> str:
    """Decodes base64 string and saves as image file."""
    if "," in base64_str:
        base64_str = base64_str.split(",")[1]
        
    img_data = base64.b64decode(base64_str)
    return save_uploaded_image(img_data, "webcam_capture.jpg")
