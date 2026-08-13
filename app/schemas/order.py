from pydantic import BaseModel
from typing import Optional

class Order(BaseModel):
    customer_name: str
    product_id: int
    quantity: int
    status: Optional[str] = "Pending"

    class Config:
        from_attributes = True