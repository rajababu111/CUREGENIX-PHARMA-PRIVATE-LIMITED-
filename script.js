// Replace this with your verified business enquiry email before publishing.
const BUSINESS_EMAIL = "REPLACE-WITH-YOUR-EMAIL@example.com";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const status = document.getElementById("form-status");

  if (BUSINESS_EMAIL.startsWith("REPLACE-")) {
    status.textContent = "Please add your verified company email in script.js before using the enquiry form.";
    return;
  }

  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website enquiry: ${form.get("interest")}`);
  const body = encodeURIComponent(
    `Name: ${form.get("name")}\nEmail: ${form.get("email")}\nEnquiry type: ${form.get("interest")}\n\nMessage:\n${form.get("message")}`
  );
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});
