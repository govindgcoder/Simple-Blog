from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from . import router
from dotenv import load_dotenv
import os

load_dotenv()

MONGO_URI = os.environ.get("MONGO_URI")

origins = [
    "http://localhost:8000",
    "http://localhost:27013",
    "http://localhost:5173",  
]

app = FastAPI()

app.add_middleware(
   CORSMiddleware,
   allow_origins=origins,
   allow_credentials=True,
   allow_methods=["GET", "POST", "PUT", "DELETE"],
   allow_headers=["*"]

)

app.include_router(router.router)

@app.get("/")
def read_root():
   return {"message": "Server is running"}