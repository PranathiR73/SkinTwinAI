import uuid
from datetime import datetime, timezone
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from app.database import db
from app.auth.dependencies import get_current_user
from app.schemas.all_schemas import ProductCreate, ProductUpdate, ProductOut

router = APIRouter(prefix="/products", tags=["Product Shelf"])

@router.get("", response_model=List[ProductOut])
async def get_products(
    category: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    query = {"user_id": user_id}
    if category:
        query["category"] = category
        
    docs = db.products.find(query, sort=[("created_at", -1)])
    results = []
    for d in docs:
        results.append(ProductOut(
            id=str(d["_id"]),
            user_id=d["user_id"],
            name=d["name"],
            brand=d.get("brand", "Unknown"),
            category=d.get("category", "General"),
            ingredients=d.get("ingredients", []),
            used_in=d.get("used_in", ["morning", "night"]),
            image_url=d.get("image_url"),
            notes=d.get("notes"),
            created_at=d.get("created_at", "")
        ))
    return results

@router.post("", response_model=ProductOut, status_code=status.HTTP_201_CREATED)
async def create_product(
    prod_in: ProductCreate,
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    prod_id = str(uuid.uuid4())
    now_str = datetime.now(timezone.utc).isoformat() + "Z"
    
    doc = {
        "_id": prod_id,
        "user_id": user_id,
        "name": prod_in.name,
        "brand": prod_in.brand,
        "category": prod_in.category,
        "ingredients": prod_in.ingredients,
        "used_in": prod_in.used_in,
        "image_url": prod_in.image_url,
        "notes": prod_in.notes,
        "created_at": now_str
    }
    db.products.insert_one(doc)
    
    return ProductOut(
        id=prod_id,
        user_id=user_id,
        name=prod_in.name,
        brand=prod_in.brand,
        category=prod_in.category,
        ingredients=prod_in.ingredients,
        used_in=prod_in.used_in,
        image_url=prod_in.image_url,
        notes=prod_in.notes,
        created_at=now_str
    )

@router.get("/{prod_id}", response_model=ProductOut)
async def get_product(prod_id: str, current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    d = db.products.find_one({"_id": prod_id, "user_id": user_id})
    if not d:
        raise HTTPException(status_code=404, detail="Product not found")
        
    return ProductOut(
        id=str(d["_id"]),
        user_id=d["user_id"],
        name=d["name"],
        brand=d.get("brand", "Unknown"),
        category=d.get("category", "General"),
        ingredients=d.get("ingredients", []),
        used_in=d.get("used_in", ["morning", "night"]),
        image_url=d.get("image_url"),
        notes=d.get("notes"),
        created_at=d.get("created_at", "")
    )

@router.put("/{prod_id}", response_model=ProductOut)
async def update_product(
    prod_id: str,
    prod_in: ProductUpdate,
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    update_data = {}
    if prod_in.name is not None: update_data["name"] = prod_in.name
    if prod_in.brand is not None: update_data["brand"] = prod_in.brand
    if prod_in.category is not None: update_data["category"] = prod_in.category
    if prod_in.ingredients is not None: update_data["ingredients"] = prod_in.ingredients
    if prod_in.used_in is not None: update_data["used_in"] = prod_in.used_in
    if prod_in.image_url is not None: update_data["image_url"] = prod_in.image_url
    if prod_in.notes is not None: update_data["notes"] = prod_in.notes
    
    res = db.products.update_one({"_id": prod_id, "user_id": user_id}, {"$set": update_data})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
        
    updated = db.products.find_one({"_id": prod_id, "user_id": user_id})
    return ProductOut(
        id=str(updated["_id"]),
        user_id=updated["user_id"],
        name=updated["name"],
        brand=updated.get("brand", "Unknown"),
        category=updated.get("category", "General"),
        ingredients=updated.get("ingredients", []),
        used_in=updated.get("used_in", ["morning", "night"]),
        image_url=updated.get("image_url"),
        notes=updated.get("notes"),
        created_at=updated.get("created_at", "")
    )

@router.delete("/{prod_id}")
async def delete_product(prod_id: str, current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    res = db.products.delete_one({"_id": prod_id, "user_id": user_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"message": "Product removed from shelf successfully"}
