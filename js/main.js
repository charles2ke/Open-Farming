document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.remove("error", "success");

    const name = form.elements.name.value.trim();
    const message = form.elements.message.value.trim();

    if (!form.checkValidity() || !name || !message) {
      status.textContent = "Please fill in all fields with a valid email address.";
      status.classList.add("error");
      return;
    }

    status.textContent = `Thanks, ${name}! Messages are not sent yet — this form is a preview.`;
    status.classList.add("success");
    form.reset();
  });
});
