from fastapi import APIRouter, HTTPException
from app.schemas.customer import Customer
from app.database import supabase

router = APIRouter(
    prefix="/customers",
    tags=["👤 Customers"]
)


@router.post(
    "",
    summary="Create Customer",
    description="Creates a new customer."
)
def add_customer(
    customer: Customer
):

    response = (
        supabase
        .table("customers")
        .insert(customer.model_dump())
        .execute()
    )

    return {
        "success": True,
        "message": "Customer created successfully.",
        "data": response.data
    }


@router.get(
    "",
    summary="Get All Customers",
    description="Returns all customers."
)
def get_customers():

    response = (
        supabase
        .table("customers")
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
    summary="Get Customer",
    description="Returns a customer by ID."
)
def get_customer(
    id: int
):

    response = (
        supabase
        .table("customers")
        .select("*")
        .eq("id", id)
        .execute()
    )

    if not response.data:
        raise HTTPException(
            status_code=404,
            detail="Customer not found."
        )

    return {
        "success": True,
        "data": response.data[0]
    }


@router.put(
    "/{id}",
    summary="Update Customer",
    description="Updates an existing customer."
)
def update_customer(
    id: int,
    customer: Customer
):

    existing = (
        supabase
        .table("customers")
        .select("*")
        .eq("id", id)
        .execute()
    )

    if not existing.data:
        raise HTTPException(
            status_code=404,
            detail="Customer not found."
        )

    response = (
        supabase
        .table("customers")
        .update(customer.model_dump())
        .eq("id", id)
        .execute()
    )

    return {
        "success": True,
        "message": "Customer updated successfully.",
        "data": response.data
    }


@router.delete(
    "/{id}",
    summary="Delete Customer",
    description="Deletes a customer."
)
def delete_customer(
    id: int
):

    existing = (
        supabase
        .table("customers")
        .select("*")
        .eq("id", id)
        .execute()
    )

    if not existing.data:
        raise HTTPException(
            status_code=404,
            detail="Customer not found."
        )

    response = (
        supabase
        .table("customers")
        .delete()
        .eq("id", id)
        .execute()
    )

    return {
        "success": True,
        "message": "Customer deleted successfully.",
        "data": response.data
    }