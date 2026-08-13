from fastapi import APIRouter, HTTPException
from app.schemas.auth import UserRegister, UserLogin
from app.database import supabase

from passlib.context import CryptContext
from jose import jwt
from datetime import datetime, timedelta

router = APIRouter(
    prefix="/auth",
    tags=["🔐 Authentication"]
)

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

SECRET_KEY = "BakeryOrderManagementSecretKey2026"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60


def hash_password(password: str):
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str):
    return pwd_context.verify(plain_password, hashed_password)


def create_access_token(data: dict):
    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({"exp": expire})

    return jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


# ==========================
# Register
# ==========================

@router.post(
    "/register",
    summary="Register User",
    description="Creates a new user account."
)
def register(user: UserRegister):
    try:
        print("STEP 1 - Register request received")

        existing = (
            supabase
            .table("users")
            .select("*")
            .eq("email", user.email)
            .execute()
        )

        print("STEP 2 - Email checked")

        if existing.data:
            raise HTTPException(
                status_code=400,
                detail="Email already exists."
            )

        hashed_password = hash_password(user.password)
        print("STEP 3 - Password hashed")

        data = {
            "username": user.username,
            "email": user.email,
            "password": hashed_password
        }

        print("STEP 4 - Inserting into database")

        response = (
            supabase
            .table("users")
            .insert(data)
            .execute()
        )

        print("STEP 5 - User inserted successfully")

        return {
            "success": True,
            "message": "User registered successfully.",
            "data": response.data
        }

    except Exception as e:
        print("\n========== REGISTER ERROR ==========")
        print(type(e).__name__)
        print(str(e))
        print("====================================\n")
        raise


# ==========================
# Login
# ==========================

@router.post(
    "/login",
    summary="User Login",
    description="Authenticates a user and returns a JWT access token."
)
def login(user: UserLogin):

    response = (
        supabase
        .table("users")
        .select("*")
        .eq("email", user.email)
        .execute()
    )

    if not response.data:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        )

    db_user = response.data[0]

    if not verify_password(
        user.password,
        db_user["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        )

    access_token = create_access_token(
        {
            "sub": db_user["email"],
            "username": db_user["username"]
        }
    )

    return {
        "success": True,
        "message": "Login successful.",
        "access_token": access_token,
        "token_type": "bearer"
    }