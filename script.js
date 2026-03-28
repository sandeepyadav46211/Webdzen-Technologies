let posts = JSON.parse(localStorage.getItem("posts")) || [];

function addPost() {
  let title = document.getElementById("title").value;
  let caption = document.getElementById("caption").value;
  let hashtags = document.getElementById("hashtags").value;
  let platform = document.getElementById("platform").value;
  let date = document.getElementById("date").value;

  if (title === "" || caption === "") {
    alert("Please fill all required fields");
    return;
  }

  let post = {
    id: Date.now(),
    title,
    caption,
    hashtags,
    platform,
    date
  };

  posts.push(post);
  localStorage.setItem("posts", JSON.stringify(posts));

  displayPosts();
  clearForm();
}

function displayPosts() {
  let container = document.getElementById("posts");
  container.innerHTML = "";

  posts.forEach(post => {
    container.innerHTML += `
      <div class="card">
        <h3>${post.title}</h3>
        <p>${post.caption}</p>
        <p class="tag">${post.hashtags}</p>
        <p><strong>${post.platform}</strong></p>
        <p>📅 ${post.date}</p>
        <button class="delete" onclick="deletePost(${post.id})">Delete</button>
      </div>
    `;
  });
}

function deletePost(id) {
  posts = posts.filter(post => post.id !== id);
  localStorage.setItem("posts", JSON.stringify(posts));
  displayPosts();
}

function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("caption").value = "";
  document.getElementById("hashtags").value = "";
  document.getElementById("date").value = "";
}

displayPosts();