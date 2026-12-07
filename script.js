
function showPage() {
  let page = location.hash.replace("#", "") || "home";

  const pages = document.querySelectorAll(".page");
  const selected = document.getElementById(page);

  pages.forEach(item => {
    item.classList.remove("active");
  });

  if (selected) {
    selected.classList.add("active");
  } else {
    document.getElementById("home").classList.add("active");
  }

  document.querySelector("nav").classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function toggleMenu() {
  document.querySelector("nav").classList.toggle("open");
}

window.addEventListener("hashchange", showPage);
window.addEventListener("DOMContentLoaded", showPage);

document.getElementById("year").textContent =
  new Date().getFullYear();
