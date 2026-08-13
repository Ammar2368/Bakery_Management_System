from fastapi import APIRouter, HTTPException, Depends
from app.schemas.product import Product
from app.database import supabase
from app.security import get_current_user

router = APIRouter(
    prefix="/products",
    tags=["🍰 Products"]
)

@router.post(
    "",
    summary="Create Product",
    description="Creates a new bakery product."
)
def add_product(product: Product):
    response = (
        supabase
        .table("products")
        .insert(product.model_dump())
        .execute()
    )

    return {
        "success": True,
        "message": "Product created successfully.",
        "data": response.data
    }

@router.get(
    "",
    summary="Get All Products",
    description="Returns all bakery products."
)
def get_products():
    response = supabase.table("products").select("*").execute()
    return {
        "success": True,
        "count": len(response.data),
        "data": response.data
    }

@router.get(
    "/{id}",
    summary="Get Product"
)
def get_product(id: int): # 🔓 Lock removed!
    response = supabase.table("products").select("*").eq("id", id).execute()
    
    if not response.data:
        raise HTTPException(status_code=404, detail="Product not found.")
        
    return {"success": True, "data": response.data[0]}

@router.put(
    "/{id}",
    summary="Update Product"
)
def update_product(id: int, product: Product): # 🔓 Lock removed!
    existing = supabase.table("products").select("*").eq("id", id).execute()
    if not existing.data:
        raise HTTPException(status_code=404, detail="Product not found.")

    response = supabase.table("products").update(product.model_dump()).eq("id", id).execute()
    
    return {"success": True, "message": "Product updated successfully.", "data": response.data}

@router.delete(
    "/{id}",
    summary="Delete Product"
)
def delete_product(id: int): # 🔓 Lock removed!
    existing = supabase.table("products").select("*").eq("id", id).execute()
    if not existing.data:
        raise HTTPException(status_code=404, detail="Product not found.")

    response = supabase.table("products").delete().eq("id", id).execute()
    
    return {"success": True, "message": "Product deleted successfully.", "data": response.data}