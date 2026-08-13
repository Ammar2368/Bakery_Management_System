from fastapi import APIRouter, HTTPException, Depends
from app.schemas.category import Category
from app.database import supabase
from app.security import get_current_user

router = APIRouter(
    prefix="/categories",
    tags=["📂 Categories"]
)


@router.post(
    "",
    summary="Create Category",
    description="Creates a new bakery category."
)
def add_category(
    category: Category,
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("categories")
        .insert(category.model_dump())
        .execute()
    )

    return {
        "success": True,
        "message": "Category created successfully.",
        "data": response.data
    }


@router.get(
    "",
    summary="Get All Categories",
    description="Returns all available categories."
)
def get_categories(
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("categories")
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
    summary="Get Category",
    description="Returns a category by ID."
)
def get_category(
    id: int,
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("categories")
        .select("*")
        .eq("id", id)
        .execute()
    )

    if not response.data:
        raise HTTPException(
            status_code=404,
            detail="Category not found."
        )

    return {
        "success": True,
        "data": response.data[0]
    }


@router.put(
    "/{id}",
    summary="Update Category",
    description="Updates an existing category."
)
def update_category(
    id: int,
    category: Category,
    current_user: dict = Depends(get_current_user)
):

    existing = (
        supabase
        .table("categories")
        .select("*")
        .eq("id", id)
        .execute()
    )

    if not existing.data:
        raise HTTPException(
            status_code=404,
            detail="Category not found."
        )

    response = (
        supabase
        .table("categories")
        .update(category.model_dump())
        .eq("id", id)
        .execute()
    )

    return {
        "success": True,
        "message": "Category updated successfully.",
        "data": response.data
    }


@router.delete(
    "/{id}",
    summary="Delete Category",
    description="Deletes a category."
)
def delete_category(
    id: int,
    current_user: dict = Depends(get_current_user)
):

    existing = (
        supabase
        .table("categories")
        .select("*")
        .eq("id", id)
        .execute()
    )

    if not existing.data:
        raise HTTPException(
            status_code=404,
            detail="Category not found."
        )

    response = (
        supabase
        .table("categories")
        .delete()
        .eq("id", id)
        .execute()
    )

    return {
        "success": True,
        "message": "Category deleted successfully.",
        "data": response.data
    }