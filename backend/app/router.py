from fastapi import APIRouter, Depends, status
from . import db
from pymongo.collection import Collection
from datetime import datetime, timezone
from .models import PostDB, PostCreate, PyObjectId

router = APIRouter(
   prefix="/posts",
   tags=["Posts"]
)

@router.get("/", response_model=list[PostDB])
def get_all_posts(collection: Collection = Depends(db.get_posts_collection)):
   posts_cursor = collection.find()
   post_list=list(posts_cursor)
   return post_list

@router.post(
   "/",
   response_model=PostDB,
   status_code=status.HTTP_201_CREATED
)
def create_new_post(new_post: PostCreate, collection: Collection = Depends(db.get_posts_collection)):
   post_data = new_post.model_dump()
   post_data["created_on"]=datetime.now(timezone.utc)
   insert_result=collection.insert_one(post_data)
   created_post=collection.find_one({"_id":insert_result.inserted_id})
   return created_post