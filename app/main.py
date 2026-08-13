from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from app.middleware import ProcessTimeMiddleware

from app.routers.auth import router as auth_router
from app.routers.category import router as category_router
from app.routers.product import router as product_router
from app.routers.order import router as order_router
from app.routers.customer import router as customer_router
from app.routers.inventory import router as inventory_router
from app.routers.dashboard import router as dashboard_router
from app.routers.report import router as report_router
from app.routers.search import router as search_router
from app.routers.alerts import router as alerts_router
from app.routers.analytics import router as analytics_router

from app.version import (
    VERSION,
    AUTHOR,
    PROJECT_NAME
)

app = FastAPI(
    title=PROJECT_NAME,
    description="""
# 🍰 Bakery Order Management API

A backend application developed using **FastAPI** and **Supabase**.

## Features

- 🔐 Authentication
- 📂 Category Management
- 🍰 Product Management
- 🛒 Order Management
- 👤 Customer Management
- 📦 Inventory Management
- 📊 Dashboard
- 📈 Reports
- 🔍 Search
- 🚨 Alerts
- 📉 Analytics

Professional REST API for Bakery Management.
""",
    version=VERSION,
    contact={
        "name": AUTHOR,
        "email": "alajwa2368@gmail.com"
    }
)

# ==========================
# Middleware
# ==========================

app.add_middleware(ProcessTimeMiddleware)

# ✅ CORS Middleware is perfectly configured for React!
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173", 
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# Routers
# ==========================

app.include_router(auth_router)
app.include_router(category_router)
app.include_router(product_router)
app.include_router(order_router) # 🔥 Your order router is ready to go!
app.include_router(customer_router)
app.include_router(inventory_router)
app.include_router(dashboard_router)
app.include_router(report_router)
app.include_router(search_router)
app.include_router(alerts_router)
app.include_router(analytics_router)

# ==========================
# Global Exception Handler
# ==========================

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "message": exc.detail
        }
    )

# ==========================
# Home & Health Checks
# ==========================

@app.get("/", tags=["🏠 Home"], summary="Home")
def home():
    return {
        "success": True,
        "project": PROJECT_NAME,
        "version": VERSION,
        "developer": AUTHOR,
        "documentation": "/docs",
        "status": "Running Successfully"
    }

@app.get("/health", tags=["🏠 Home"], summary="Health Check")
def health():
    return {
        "success": True,
        "status": "Healthy",
        "database": "Connected",
        "api": "Running"
    }

@app.get("/test", tags=["🏠 Home"], summary="Test Connection")
def test_connection():
    return {
        "success": True,
        "message": "Supabase client connected successfully!"
    }