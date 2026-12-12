// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
  const toggleIcon = navToggle.querySelector("i");

  const setMenuOpen = (isOpen) => {
    primaryNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    if (toggleIcon) {
      toggleIcon.className = isOpen ? "bi bi-x-lg" : "bi bi-list";
    }
  };

  navToggle.addEventListener("click", () => {
    const isOpen = !primaryNav.classList.contains("is-open");
    setMenuOpen(isOpen);
  });

  // Close mobile menu when a nav link is selected
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Close mobile menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
}

// Citizen inquiry form handler (ready to connect to Supabase/API later)
const inquiryForm = document.querySelector("#inquiry-form");
const formFeedback = document.querySelector("#form-feedback");

if (inquiryForm && formFeedback) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = inquiryForm.querySelector("#name").value.trim();
    const ward = inquiryForm.querySelector("#ward").value.trim();
    const message = inquiryForm.querySelector("#message").value.trim();

    if (!name || !ward || !message) {
      return;
    }

    formFeedback.textContent = `Thank you, ${name} (${ward}). Your inquiry has been recorded locally. Connect a backend or Supabase later to save submissions online.`;
    formFeedback.hidden = false;
    inquiryForm.reset();
  });
}

// Keep footer copyright year current
const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
