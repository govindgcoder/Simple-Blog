function PostDisplay({posts}){
   if(!posts||posts.length==0){
      return <div className="flex mt-8 justify-center w-full">
         <h1>No posts found!</h1>
      </div>
   }
   return <div className="w-full flex flex-col items-center">
      {posts.map(post => (
         <div key={post.id} className="flex flex-col my-4 border w-72 p-2">
            <p className="font-black">{post.title}</p>
            <p className="italic">{post.author}</p>
            <p>{post.content}</p>
         </div>
      ))}
   </div>
}

export default PostDisplay;