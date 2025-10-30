from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi
from dotenv import load_dotenv

import os

load_dotenv()

MONGO_URI = os.environ.get("MONGO_URI")

try:
   client = MongoClient(MONGO_URI)
   db = client.get_database()

   client.admin.command('ping')
   print("successfully connected to mongoDB")
except Exception as e:
   print(f"could not connect: {e}")
   client=None
   db=None

def get_posts_collection():
   if db is None:
      raise Exception("Connection could not be established")
   
   return db["posts"]