const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");
const backToTop = document.querySelector(".back-to-top");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach((link) =>
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    nav?.classList.remove("open");
    document.body.classList.remove("menu-open");
  }),
);

const updateScrollUI = () => {
  backToTop?.classList.toggle("visible", window.scrollY > 500);
};
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

document.querySelector("#year").textContent = new Date().getFullYear();
