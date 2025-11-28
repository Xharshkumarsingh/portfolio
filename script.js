const urlParams = new URLSearchParams(window.location.search);
const postFile = urlParams.get("post");

if (postFile) {
  fetch("posts/" + postFile)
    .then(response => response.text())
    .then(md => {
      document.getElementById("content").innerHTML = marked.parse(md);
      document.getElementById("post-title").textContent = postFile.replace(".md", "");
    });
}
