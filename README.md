# Simple Blog

A very basic 'blog' project to relearn basics of FARM stack.

## React+TailwindCSS frontend

src/Components includes two main components:
1. PostCreateForm
2. PostDisplay

PostCreateForm uses an Input Group. It provides the User with the option to input Post title, author and content. It also provides two buttons: Clear and Submit.

Submit button calls POST for the function create_new_post(), through the prop from App.jsx.

PostDisplay uses a list of Items. It shows the current posts on the blog. Everytime the page is reloaded, it gets props from App.jsx which calls GET for the function get_all_posts().

## FastAPI + MONGODB backend

using pymongo to act as the middle-man.

Consists of basic GET and POST calls.

Data models: PostBase (title, author, content), PostCreate (same as PostBase), PostDB (with id and time)