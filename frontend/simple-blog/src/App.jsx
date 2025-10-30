import { useEffect, useState, useCallback } from 'react'
import apiClient from './api'
import PostDisplay from './Components/PostDisplay'
import PostCreateForm from './Components/PostCreateForm'
import './index.css'

function App() {
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await apiClient.get('/posts/');
        setPosts(response.data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const onCreatePost = useCallback(async (postData) => {
    try {
      const response = await apiClient.post('/posts/', postData);
      const newPost = response.data;
      setPosts(prevPosts => [newPost, ...prevPosts]);
    } catch (error) {
      console.log("Error creating post: ", error);
    }
  }, []);

  return (
    <div id='App' className='max-w-4xl mx-auto p-8'>
      <h1 className='text-4xl font-bold text-center mb-8'>
        Simple Blog
      </h1>
      
      <PostCreateForm onCreatePost={onCreatePost}/>
      {isLoading ? (
        <p className='text-center mt-8'>Loading posts...</p>
      ) : (
        <PostDisplay posts={posts} />
      )}
    </div>
  )
}

export default App