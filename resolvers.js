import User from "./models/User.js";
import Post from "./models/Post.js";
import Comment from "./models/Comment.js";

const resolvers = {
  User: {
    posts: async (parent) => await Post.find({ userId: parent._id }),
  },
  Post: {
    user: async (parent) => await User.findById(parent.userId),
    comments: async (parent) => await Comment.find({ postId: parent._id }),
  },
  Comment: {
    user: async (parent) => await User.findById(parent.userId),
    post: async (parent) => await Post.findById(parent.postId),
  },
  Query: {
    getAllUsers: async () => await User.find(),
    getUserById: async (_, { id }) => await User.findById(id),

    getAllPosts: async () => await Post.find(),
    getPostById: async (_, { id }) => await Post.findById(id),

    getAllComments: async () => await Comment.find(),
    getCommentById: async (_, { id }) => await Comment.findById(id),

    getPostsByUser: async (_, { userId }) => await Post.find({ userId }),
    getUserByPost: async (_, { postId }) => {
      const post = await Post.findById(postId);
      return post ? await User.findById(post.userId) : null;
    },
    getCommentsByPost: async (_, { postId }) => await Comment.find({ postId }),
    getPostByComment: async (_, { commentId }) => {
      const comment = await Comment.findById(commentId);
      return comment ? await Post.findById(comment.postId) : null;
    },
  },
  Mutation: {
    addUser: async (_, { name, email, age }) => await User.create({ name, email, age }),
    updateUser: async (_, { id, name, email, age }) =>
      await User.findByIdAndUpdate(
        id,
        { ...(name !== undefined && { name }), ...(email !== undefined && { email }), ...(age !== undefined && { age }) },
        { new: true }
      ),
    deleteUser: async (_, { id }) => await User.findByIdAndDelete(id),

    addPost: async (_, { title, content, userId }) => await Post.create({ title, content, userId }),
    updatePost: async (_, { id, title, content, userId }) =>
      await Post.findByIdAndUpdate(
        id,
        { ...(title !== undefined && { title }), ...(content !== undefined && { content }), ...(userId !== undefined && { userId }) },
        { new: true }
      ),
    deletePost: async (_, { id }) => await Post.findByIdAndDelete(id),

    addComment: async (_, { text, postId, userId }) => await Comment.create({ text, postId, userId }),
    updateComment: async (_, { id, text, postId, userId }) =>
      await Comment.findByIdAndUpdate(
        id,
        { ...(text !== undefined && { text }), ...(postId !== undefined && { postId }), ...(userId !== undefined && { userId }) },
        { new: true }
      ),
    deleteComment: async (_, { id }) => await Comment.findByIdAndDelete(id),
  },
};

export default resolvers;
