from fastapi import APIRouter, Depends
from app.database import supabase
from app.security import get_current_user

router = APIRouter(
    prefix="/dashboard",
    tags=["📊 Dashboard"]
)


@router.get(
    "",
    summary="Dashboard Overview",
    description="Returns an overview of the Bakery Order Management System."
)
def dashboard(
    current_user: dict = Depends(get_current_user)
):

    categories = (
        supabase
        .table("categories")
        .select("*")
        .execute()
    )

    products = (
        supabase
        .table("products")
        .select("*")
        .execute()
    )

    customers = (
        supabase
        .table("customers")
        .select("*")
        .execute()
    )

    orders = (
        supabase
        .table("orders")
        .select("*")
        .execute()
    )

    inventory = (
        supabase
        .table("inventory")
        .select("*")
        .execute()
    )

    total_revenue = sum(
        order["total_price"]
        for order in orders.data
    )

    low_stock = (
        supabase
        .table("products")
        .select("*")
        .lt("stock", 10)
        .execute()
    )

    return {
        "success": True,
        "message": "Dashboard data retrieved successfully.",
        "dashboard": {
            "total_categories": len(categories.data),
            "total_products": len(products.data),
            "total_customers": len(customers.data),
            "total_orders": len(orders.data),
            "total_inventory_records": len(inventory.data),
            "total_revenue": total_revenue,
            "low_stock_products": len(low_stock.data)
        }
    }