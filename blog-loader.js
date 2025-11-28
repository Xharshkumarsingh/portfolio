const postsDiv = document.getElementById("posts");

// List your markdown posts here
const posts = [
  { title: "My First Post", file: "first-post.md" },
  { title: "Second Post", file: "second-post.md" }
];

posts.forEach(post => {
  const link = document.createElement("a");
  link.href = `post.html?post=${post.file}`;
  link.className = "post-link";
  link.textContent = post.title;
  postsDiv.appendChild(link);
});
