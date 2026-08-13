from pydantic import BaseModel
from typing import Optional

class Product(BaseModel):
    name: str
    category_id: int
    price: float
    stock: int

    class Config:
        from_attributes = True