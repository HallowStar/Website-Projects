const hamburgerButton = document.getElementById("hamburger-menu");
const navigationBar = document.querySelector(".header");

// Toggle Hamburger Navbar
hamburgerButton.addEventListener("click", () => {
  navigationBar.classList.toggle("show");
});

// Close navbar when press other things

document.addEventListener("click", (e) => {
  if (
    !hamburgerButton.contains(e.target) &&
    !navigationBar.contains(e.target)
  ) {
    navigationBar.classList.remove("show");
  }
});
