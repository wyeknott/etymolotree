from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import routes

app = FastAPI(
    title="EtymoloTree API",
    description="API for fetching and visualizing word etymologies",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(routes.router, prefix="/api", tags=["etymology"])


@app.get("/")
async def root():
    return {"message": "EtymoloTree API", "version": "1.0.0"}


@app.get("/health")
async def health():
    return {"status": "healthy"}
