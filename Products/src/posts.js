/* eslint-disable no-unused-vars */
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function addPost() {
  let title = document.getElementById("title").value;
  let body = document.getElementById("body").value;

  posts.push({ title, body });
  localStorage.setItem("posts", JSON.stringify(posts));

  displayPosts();
}

function displayPosts(data = posts) {
  let table = document.getElementById("postTable");
  table.innerHTML = "";

  data.forEach((p, i) => {
    table.innerHTML += `
      <tr>
        <td>${p.title}</td>
        <td>${p.body}</td>
        <td>
          <button onclick="deletePost(${i})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deletePost(i) {
  posts.splice(i, 1);
  localStorage.setItem("posts", JSON.stringify(posts));
  displayPosts();
}

function searchPost() {
  let value = document.getElementById("search").value.toLowerCase();

  let filtered = posts.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  displayPosts(filtered);
}

function goHome() {
  window.location.href = "index.html";
}

displayPosts();