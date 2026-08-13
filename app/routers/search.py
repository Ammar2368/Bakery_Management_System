from fastapi import APIRouter, HTTPException, Depends
from app.database import supabase
from app.security import get_current_user

router = APIRouter(
    prefix="/search",
    tags=["🔍 Search"]
)


@router.get(
    "/products/{name}",
    summary="Search Products",
    description="Search products by name."
)
def search_product(
    name: str,
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("products")
        .select("*")
        .ilike("name", f"%{name}%")
        .execute()
    )

    if not response.data:
        raise HTTPException(
            status_code=404,
            detail=f"No products found matching '{name}'."
        )

    return {
        "success": True,
        "message": "Products found successfully.",
        "search_keyword": name,
        "count": len(response.data),
        "data": response.data
    }


@router.get(
    "/category/{category_id}",
    summary="Search Products by Category",
    description="Returns all products for a given category."
)
def search_by_category(
    category_id: int,
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("products")
        .select("*")
        .eq("category_id", category_id)
        .execute()
    )

    return {
        "success": True,
        "category_id": category_id,
        "count": len(response.data),
        "data": response.data
    }


@router.get(
    "/price/{min_price}/{max_price}",
    summary="Search Products by Price",
    description="Returns all products within a price range."
)
def search_by_price(
    min_price: float,
    max_price: float,
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("products")
        .select("*")
        .gte("price", min_price)
        .lte("price", max_price)
        .execute()
    )

    return {
        "success": True,
        "price_range": {
            "min": min_price,
            "max": max_price
        },
        "count": len(response.data),
        "data": response.data
    }