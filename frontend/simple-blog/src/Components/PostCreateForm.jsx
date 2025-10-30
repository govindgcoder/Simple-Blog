import { useState } from "react";

function PostCreateForm({ onCreatePost }) {
  const [postData, setPostData] = useState({
    title: "",
    author: "",
    content: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPostData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onCreatePost(postData);
    setPostData({ title: "", author: "", content: "" });
  };
  
  const handleClear = () => {
    setPostData({ title: "", author: "", content: "" });
  }

  return (
    <div className="flex flex-col gap-2">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 self-center mt-4">
        <div className="flex w-72 justify-between">
          <label htmlFor="title" className="font-medium">
            Title:
          </label>
          <input
            type="text"
            value={postData.title}
            className="border "
            name="title"
            id="title"
            onChange={handleChange}
          />
        </div>
        <div className="flex w-72 justify-between">
          <label htmlFor="author" className="font-medium">
            Author:
          </label>
          <input
            type="text"
            value={postData.author}
            className="border"
            name="author"
            id="author"
            onChange={handleChange}
          />
        </div>
         <div className="flex w-72 flex-col">
          <label htmlFor="content" className="font-medium mb-1">
            Content:
          </label>
          <textarea
            value={postData.content}
            name="content"
            className="border w-full h-48 p-1"
            id="content"
            onChange={handleChange}
          />
        </div>
        <div className="flex justify-end gap-2 w-72">
          <button
            type="button"
            onClick={handleClear}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
          >
            Clear
          </button>
          <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
            Post
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostCreateForm;
