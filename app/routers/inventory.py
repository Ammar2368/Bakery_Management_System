from fastapi import APIRouter, HTTPException, Depends
from app.schemas.inventory import Inventory
from app.database import supabase
from app.security import get_current_user

router = APIRouter(
    prefix="/inventory",
    tags=["📦 Inventory"]
)


@router.post(
    "",
    summary="Create Inventory",
    description="Creates a new inventory record."
)
def add_inventory(
    inventory: Inventory,
    current_user: dict = Depends(get_current_user)
):

    product = (
        supabase
        .table("products")
        .select("*")
        .eq("id", inventory.product_id)
        .execute()
    )

    if not product.data:
        raise HTTPException(
            status_code=404,
            detail="Product not found."
        )

    response = (
        supabase
        .table("inventory")
        .insert(inventory.model_dump())
        .execute()
    )

    return {
        "success": True,
        "message": "Inventory created successfully.",
        "data": response.data
    }


@router.get(
    "",
    summary="Get All Inventory",
    description="Returns all inventory records."
)
def get_inventory(
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("inventory")
        .select("*")
        .execute()
    )

    return {
        "success": True,
        "count": len(response.data),
        "data": response.data
    }


@router.get(
    "/{id}",
    summary="Get Inventory",
    description="Returns a single inventory record."
)
def get_inventory_by_id(
    id: int,
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("inventory")
        .select("*")
        .eq("id", id)
        .execute()
    )

    if not response.data:
        raise HTTPException(
            status_code=404,
            detail="Inventory record not found."
        )

    return {
        "success": True,
        "data": response.data[0]
    }


@router.put(
    "/{id}",
    summary="Update Inventory",
    description="Updates an inventory record."
)
def update_inventory(
    id: int,
    inventory: Inventory,
    current_user: dict = Depends(get_current_user)
):

    existing = (
        supabase
        .table("inventory")
        .select("*")
        .eq("id", id)
        .execute()
    )

    if not existing.data:
        raise HTTPException(
            status_code=404,
            detail="Inventory record not found."
        )

    product = (
        supabase
        .table("products")
        .select("*")
        .eq("id", inventory.product_id)
        .execute()
    )

    if not product.data:
        raise HTTPException(
            status_code=404,
            detail="Product not found."
        )

    response = (
        supabase
        .table("inventory")
        .update(inventory.model_dump())
        .eq("id", id)
        .execute()
    )

    return {
        "success": True,
        "message": "Inventory updated successfully.",
        "data": response.data
    }


@router.delete(
    "/{id}",
    summary="Delete Inventory",
    description="Deletes an inventory record."
)
def delete_inventory(
    id: int,
    current_user: dict = Depends(get_current_user)
):

    existing = (
        supabase
        .table("inventory")
        .select("*")
        .eq("id", id)
        .execute()
    )

    if not existing.data:
        raise HTTPException(
            status_code=404,
            detail="Inventory record not found."
        )

    response = (
        supabase
        .table("inventory")
        .delete()
        .eq("id", id)
        .execute()
    )

    return {
        "success": True,
        "message": "Inventory deleted successfully.",
        "data": response.data
    }