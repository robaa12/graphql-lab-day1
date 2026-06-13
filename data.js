let users = [
  { id: "1", name: "Alice Johnson", email: "alice@example.com" },
  { id: "2", name: "Bob Smith", email: "bob@example.com" },
  { id: "3", name: "Charlie Brown", email: "charlie@example.com" },
];

let posts = [
  { id: "1", title: "Introduction to GraphQL", content: "GraphQL is a query language for APIs.", userId: "1" },
  { id: "2", title: "JavaScript Basics", content: "JavaScript is a versatile programming language.", userId: "1" },
  { id: "3", title: "Node.js Guide", content: "Node.js allows running JavaScript on the server.", userId: "2" },
];

let comments = [
  { id: "1", text: "Great article!", userId: "2", postId: "1" },
  { id: "2", text: "Very helpful, thanks!", userId: "3", postId: "1" },
  { id: "3", text: "I learned a lot.", userId: "1", postId: "3" },
  { id: "4", text: "Nice work!", userId: "3", postId: "2" },
];

let nextId = { user: 4, post: 4, comment: 5 };

export function getUsers() { return users; }
export function getUserById(id) { return users.find(u => u.id === id); }
export function addUser({ name, email }) {
  const user = { id: String(nextId.user++), name, email };
  users.push(user);
  return user;
}
export function updateUser(id, { name, email }) {
  const user = users.find(u => u.id === id);
  if (!user) return null;
  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;
  return user;
}
export function deleteUser(id) {
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return null;
  const [user] = users.splice(idx, 1);
  posts = posts.filter(p => p.userId !== id);
  comments = comments.filter(c => c.userId !== id);
  return user;
}

export function getPosts() { return posts; }
export function getPostById(id) { return posts.find(p => p.id === id); }
export function getPostsByUser(userId) { return posts.filter(p => p.userId === userId); }
export function addPost({ title, content, userId }) {
  const post = { id: String(nextId.post++), title, content, userId };
  posts.push(post);
  return post;
}
export function updatePost(id, { title, content }) {
  const post = posts.find(p => p.id === id);
  if (!post) return null;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  return post;
}
export function deletePost(id) {
  const idx = posts.findIndex(p => p.id === id);
  if (idx === -1) return null;
  const [post] = posts.splice(idx, 1);
  comments = comments.filter(c => c.postId !== id);
  return post;
}

export function getComments() { return comments; }
export function getCommentById(id) { return comments.find(c => c.id === id); }
export function getCommentsByPost(postId) { return comments.filter(c => c.postId === postId); }
export function addComment({ text, userId, postId }) {
  const comment = { id: String(nextId.comment++), text, userId, postId };
  comments.push(comment);
  return comment;
}
export function updateComment(id, { text }) {
  const comment = comments.find(c => c.id === id);
  if (!comment) return null;
  if (text !== undefined) comment.text = text;
  return comment;
}
export function deleteComment(id) {
  const idx = comments.findIndex(c => c.id === id);
  if (idx === -1) return null;
  const [comment] = comments.splice(idx, 1);
  return comment;
}
