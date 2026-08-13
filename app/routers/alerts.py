from fastapi import APIRouter, Depends
from app.database import supabase
from app.security import get_current_user

router = APIRouter(
    prefix="/alerts",
    tags=["🚨 Alerts"]
)


@router.get(
    "/low-stock",
    summary="Low Stock Alert",
    description="Returns all products with stock below 10."
)
def low_stock_alert(
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("products")
        .select("*")
        .lt("stock", 10)
        .execute()
    )

    return {
        "success": True,
        "message": "Low stock products retrieved successfully.",
        "threshold": 10,
        "count": len(response.data),
        "data": response.data
    }


@router.get(
    "/out-of-stock",
    summary="Out of Stock Products",
    description="Returns all products that are out of stock."
)
def out_of_stock(
    current_user: dict = Depends(get_current_user)
):

    response = (
        supabase
        .table("products")
        .select("*")
        .eq("stock", 0)
        .execute()
    )

    return {
        "success": True,
        "message": "Out of stock products retrieved successfully.",
        "count": len(response.data),
        "data": response.data
    }


@router.get(
    "/inventory-status",
    summary="Inventory Status",
    description="Returns inventory statistics."
)
def inventory_status(
    current_user: dict = Depends(get_current_user)
):

    all_products = (
        supabase
        .table("products")
        .select("*")
        .execute()
    )

    low_stock = (
        supabase
        .table("products")
        .select("*")
        .lt("stock", 10)
        .execute()
    )

    out_stock = (
        supabase
        .table("products")
        .select("*")
        .eq("stock", 0)
        .execute()
    )

    return {
        "success": True,
        "inventory": {
            "total_products": len(all_products.data),
            "low_stock_products": len(low_stock.data),
            "out_of_stock_products": len(out_stock.data)
        }
    }