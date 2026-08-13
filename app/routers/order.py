from fastapi import APIRouter, HTTPException
from app.schemas.order import Order
from app.database import supabase

router = APIRouter(
    prefix="/orders",
    tags=["🛒 Orders"]
)

@router.post(
    "",
    summary="Create New Order",
    description="Places an order, calculates total price, and deducts inventory stock."
)
def create_order(order: Order):
    # 1. Fetch the product to check stock and price
    product_res = supabase.table("products").select("*").eq("id", order.product_id).execute()
    
    if not product_res.data:
        raise HTTPException(status_code=404, detail="Product not found.")
        
    product = product_res.data[0]
    
    # 2. Check if we have enough stock!
    if product["stock"] < order.quantity:
        raise HTTPException(
            status_code=400, 
            detail=f"Not enough stock! Only {product['stock']} left."
        )

    # 3. Calculate the total price based on product price
    total_price = product["price"] * order.quantity

    # 4. Prepare the order data to save
    order_data = order.model_dump()
    order_data["total_price"] = total_price

    # 5. Insert the order into the database
    order_res = supabase.table("orders").insert(order_data).execute()

    # 6. Automatically deduct the stock from the products table
    new_stock = product["stock"] - order.quantity
    supabase.table("products").update({"stock": new_stock}).eq("id", order.product_id).execute()

    return {
        "success": True, 
        "message": "Order placed successfully!", 
        "data": order_res.data
    }

@router.get(
    "",
    summary="Get All Orders"
)
def get_orders():
    # Fetch orders and join with products to get the product name
    response = supabase.table("orders").select("*, products(name)").execute()
    return {
        "success": True,
        "count": len(response.data),
        "data": response.data
    }