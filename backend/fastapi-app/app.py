from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import health_check

# FastAPI application
app = FastAPI()

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include Routers
app.include_router(health_check.router, tags=["health"])
