# GraphQL Lab — User, Post, Comment API

A GraphQL API built with **Apollo Server** + **Mongoose**

## Setup

```bash
npm install
```

Make sure **MongoDB** is running locally on `mongodb://127.0.0.1:27017`.

## Run

```bash
npm start
```

Server starts at `http://localhost:4000/`.

## Schema

### Types

```
User   { id, name, email, age, posts: [Post] }
Post   { id, title, content, userId, user: User, comments: [Comment] }
Comment{ id, text, postId, userId, user: User, post: Post }
```

### Queries

| Query | Returns |
|---|---|
| `getAllUsers` | `[User]` |
| `getUserById(id)` | `User` |
| `getAllPosts` | `[Post]` |
| `getPostById(id)` | `Post` |
| `getAllComments` | `[Comment]` |
| `getCommentById(id)` | `Comment` |
| `getPostsByUser(userId)` | `[Post]` |
| `getUserByPost(postId)` | `User` |
| `getCommentsByPost(postId)` | `[Comment]` |
| `getPostByComment(commentId)` | `Post` |

### Mutations

| Mutation | Description |
|---|---|
| `addUser(name, email, age)` | Create user |
| `updateUser(id, name?, email?, age?)` | Update user |
| `deleteUser(id)` | Delete user |
| `addPost(title, content, userId)` | Create post |
| `updatePost(id, title?, content?, userId?)` | Update post |
| `deletePost(id)` | Delete post |
| `addComment(text, postId, userId)` | Create comment |
| `updateComment(id, text?, postId?, userId?)` | Update comment |
| `deleteComment(id)` | Delete comment |
