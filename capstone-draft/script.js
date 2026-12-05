// Mobile navigation and small progressive enhancements.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("is-open", !isOpen);
  });
  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    }
  });
}
document.querySelectorAll("#year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});