document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Year in Footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Dark / Light Theme Toggle with localStorage Persistence
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (themeBtn) {
      themeBtn.textContent = "Light Mode";
      themeBtn.setAttribute("aria-pressed", "true");
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("portfolio-theme", "light");
        themeBtn.textContent = "Dark Mode";
        themeBtn.setAttribute("aria-pressed", "false");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("portfolio-theme", "dark");
        themeBtn.textContent = "Light Mode";
        themeBtn.setAttribute("aria-pressed", "true");
      }
    });
  }

  // 3. Interactive Project Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        if (category === "all" || cardCat === category) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 4. Accessible Client-Side Contact Form Validation
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("full-name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      const nameError = document.getElementById("name-error");
      const emailError = document.getElementById("email-error");
      const messageError = document.getElementById("message-error");
      const statusEl = document.getElementById("form-status");

      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      statusEl.textContent = "";

      let isValid = true;

      if (nameInput.value.trim().length < 2) {
        nameError.textContent = "Please enter at least 2 characters.";
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Message must be at least 10 characters long.";
        isValid = false;
      }

      if (isValid) {
        statusEl.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been validated and recorded.`;
        contactForm.reset();
      }
    });
  }
});