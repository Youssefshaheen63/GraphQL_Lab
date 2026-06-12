import { gql } from "apollo-server";

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int!
    posts: [Post]
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    userId: ID!
    user: User
    comments: [Comment]
  }

  type Comment {
    id: ID!
    text: String!
    postId: ID!
    userId: ID!
    user: User
    post: Post
  }

  type Query {
    getAllUsers: [User]
    getUserById(id: ID!): User

    getAllPosts: [Post]
    getPostById(id: ID!): Post

    getAllComments: [Comment]
    getCommentById(id: ID!): Comment

    getPostsByUser(userId: ID!): [Post]
    getUserByPost(postId: ID!): User
    getCommentsByPost(postId: ID!): [Comment]
    getPostByComment(commentId: ID!): Post
  }

  type Mutation {
    addUser(name: String!, email: String!, age: Int!): User
    updateUser(id: ID!, name: String, email: String, age: Int): User
    deleteUser(id: ID!): User

    addPost(title: String!, content: String!, userId: ID!): Post
    updatePost(id: ID!, title: String, content: String, userId: ID): Post
    deletePost(id: ID!): Post

    addComment(text: String!, postId: ID!, userId: ID!): Comment
    updateComment(id: ID!, text: String, postId: ID, userId: ID): Comment
    deleteComment(id: ID!): Comment
  }
`;

export default typeDefs;
