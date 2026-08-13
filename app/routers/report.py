from fastapi import APIRouter, Depends
from app.database import supabase
from app.security import get_current_user

router = APIRouter(
    prefix="/reports",
    tags=["📈 Reports"]
)


@router.get(
    "/sales",
    summary="Sales Report",
    description="Returns complete sales statistics."
)
def sales_report(
    current_user: dict = Depends(get_current_user)
):

    orders = (
        supabase
        .table("orders")
        .select("*")
        .execute()
    )

    total_orders = len(orders.data)

    total_revenue = sum(
        order["total_price"]
        for order in orders.data
    )

    total_products_sold = sum(
        order["quantity"]
        for order in orders.data
    )

    average_order_value = (
        total_revenue / total_orders
        if total_orders > 0
        else 0
    )

    highest_order = (
        max(
            orders.data,
            key=lambda x: x["total_price"]
        )
        if orders.data
        else None
    )

    return {
        "success": True,
        "message": "Sales report generated successfully.",
        "report": {
            "total_orders": total_orders,
            "total_products_sold": total_products_sold,
            "total_revenue": total_revenue,
            "average_order_value": round(average_order_value, 2),
            "highest_order": highest_order
        }
    }