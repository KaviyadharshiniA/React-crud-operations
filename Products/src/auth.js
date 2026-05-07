/* eslint-disable no-unused-vars */
function goPosts() {
  window.location.href = "posts.html";
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}