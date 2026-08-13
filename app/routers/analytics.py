from fastapi import APIRouter, Depends
import time  # 🔥 Added so our AI can "think"
from app.database import supabase
from app.security import get_current_user

router = APIRouter(
    prefix="/analytics",
    tags=["📉 Analytics"]
)


@router.get(
    "/overview",
    summary="Analytics Overview",
    description="Returns sales and product analytics."
)
def analytics_overview(
    current_user: dict = Depends(get_current_user)
):

    orders = (
        supabase
        .table("orders")
        .select("*")
        .execute()
    )

    products = (
        supabase
        .table("products")
        .select("*")
        .execute()
    )

    total_orders = len(orders.data)

    total_revenue = sum(
        order["total_price"]
        for order in orders.data
    )

    average_order_value = (
        total_revenue / total_orders
        if total_orders > 0
        else 0
    )

    sales = {}

    for order in orders.data:
        product_id = order["product_id"]
        quantity = order["quantity"]

        sales[product_id] = sales.get(product_id, 0) + quantity

    ranking = sorted(
        sales.items(),
        key=lambda x: x[1],
        reverse=True
    )

    best_selling = None

    if ranking:
        product_id = ranking[0][0]

        product = (
            supabase
            .table("products")
            .select("*")
            .eq("id", product_id)
            .execute()
        )

        if product.data:
            best_selling = product.data[0]

    return {
        "success": True,
        "analytics": {
            "total_products": len(products.data),
            "total_orders": total_orders,
            "total_revenue": total_revenue,
            "average_order_value": round(average_order_value, 2),
            "best_selling_product": best_selling
        }
    }


@router.get(
    "/top-products",
    summary="Top Selling Products",
    description="Returns products sorted by quantity sold."
)
def top_products(
    current_user: dict = Depends(get_current_user)
):

    orders = (
        supabase
        .table("orders")
        .select("*")
        .execute()
    )

    sales = {}

    for order in orders.data:
        pid = order["product_id"]
        qty = order["quantity"]

        sales[pid] = sales.get(pid, 0) + qty

    ranking = sorted(
        sales.items(),
        key=lambda x: x[1],
        reverse=True
    )

    result = []

    for product_id, quantity in ranking:

        product = (
            supabase
            .table("products")
            .select("name")
            .eq("id", product_id)
            .execute()
        )

        result.append({
            "product_id": product_id,
            "product_name": product.data[0]["name"] if product.data else "Unknown",
            "quantity_sold": quantity
        })

    return {
        "success": True,
        "count": len(result),
        "data": result
    }

# ==========================================
# 🔥 NEW: The Simulated AI Endpoint
# ==========================================
@router.get(
    "/report",
    summary="Generate AI Business Report",
    description="Simulates an AI analyzing the bakery database and returning strategic insights."
)
def generate_ai_report():
    # Simulate AI "thinking" time for a realistic frontend effect
    time.sleep(1.8)
    
    # In a production app, we would pass database stats to an AI API here.
    # For now, we return a highly realistic, formatted response.
    simulated_response = """
    **SweetCrust AI System Analysis:**
    
    • **Inventory Health:** System nominal. You currently have a highly curated menu with active stock ready for deployment.
    • **Sales Velocity:** Excellent traction. Your first successful transactions have been verified.
    • **Strategic Recommendation:** Consider introducing a "SweetCrust Bundle" (e.g., pair the Strawberry Tart with a secondary item) to instantly double your Average Order Value while maximizing current inventory turnover.
    """

    return {
        "success": True,
        "report": simulated_response
    }