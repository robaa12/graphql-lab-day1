export const typeDefs = `
  type User {
    id: ID!
    name: String!
    email: String!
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
    userId: ID!
    postId: ID!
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
    getPostUser(postId: ID!): User
    getCommentsByPost(postId: ID!): [Comment]
    getCommentPost(commentId: ID!): Post
  }

  type Mutation {
    addUser(name: String!, email: String!): User
    updateUser(id: ID!, name: String, email: String): User
    deleteUser(id: ID!): User
    addPost(title: String!, content: String!, userId: ID!): Post
    updatePost(id: ID!, title: String, content: String): Post
    deletePost(id: ID!): Post
    addComment(text: String!, userId: ID!, postId: ID!): Comment
    updateComment(id: ID!, text: String): Comment
    deleteComment(id: ID!): Comment
  }
`;

export const resolvers = {
  Query: {
    getAllUsers: (_, __, { data }) => data.getUsers(),
    getUserById: (_, { id }, { data }) => data.getUserById(id),
    getAllPosts: (_, __, { data }) => data.getPosts(),
    getPostById: (_, { id }, { data }) => data.getPostById(id),
    getAllComments: (_, __, { data }) => data.getComments(),
    getCommentById: (_, { id }, { data }) => data.getCommentById(id),
    getPostsByUser: (_, { userId }, { data }) => data.getPostsByUser(userId),
    getPostUser: (_, { postId }, { data }) => {
      const post = data.getPostById(postId);
      return post ? data.getUserById(post.userId) : null;
    },
    getCommentsByPost: (_, { postId }, { data }) => data.getCommentsByPost(postId),
    getCommentPost: (_, { commentId }, { data }) => {
      const comment = data.getCommentById(commentId);
      return comment ? data.getPostById(comment.postId) : null;
    },
  },

  Mutation: {
    addUser: (_, { name, email }, { data }) => data.addUser({ name, email }),
    updateUser: (_, { id, name, email }, { data }) => data.updateUser(id, { name, email }),
    deleteUser: (_, { id }, { data }) => data.deleteUser(id),
    addPost: (_, { title, content, userId }, { data }) => data.addPost({ title, content, userId }),
    updatePost: (_, { id, title, content }, { data }) => data.updatePost(id, { title, content }),
    deletePost: (_, { id }, { data }) => data.deletePost(id),
    addComment: (_, { text, userId, postId }, { data }) => data.addComment({ text, userId, postId }),
    updateComment: (_, { id, text }, { data }) => data.updateComment(id, { text }),
    deleteComment: (_, { id }, { data }) => data.deleteComment(id),
  },

  User: {
    posts: (user, _, { data }) => data.getPostsByUser(user.id),
  },

  Post: {
    user: (post, _, { data }) => data.getUserById(post.userId),
    comments: (post, _, { data }) => data.getCommentsByPost(post.id),
  },

  Comment: {
    user: (comment, _, { data }) => data.getUserById(comment.userId),
    post: (comment, _, { data }) => data.getPostById(comment.postId),
  },
};
