// ===================================
// MODERN PORTFOLIO - ENHANCED SCRIPT
// ===================================

document.addEventListener("DOMContentLoaded", function () {
  /* ===== NAVBAR FUNCTIONALITY ===== */
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".navlinks");
  const sections = document.querySelectorAll("section[id]");
  const hamburger = document.getElementById("hamburger");
  const mobileClose = document.getElementById("mobile-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");
  const mobileNavLinks = document.querySelectorAll(".mobile-navlinks");

  // Navbar scroll effect & scroll-spy
  function updateActiveNav() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 24);
    }

    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 160;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        link.classList.toggle("active", href === `#${current}`);
      }
    });

    mobileNavLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        link.classList.toggle("active", href === `#${current}`);
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // Smooth scroll for anchor navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });

  /* ===== MOBILE MENU ===== */
  function setMobileMenu(open) {
    if (!mobileMenu || !mobileMenuOverlay) return;
    mobileMenu.classList.toggle("active", open);
    mobileMenuOverlay.classList.toggle("active", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (hamburger) {
      hamburger.setAttribute("aria-expanded", String(open));
    }
  }

  function toggleMobileMenu() {
    const isOpen = mobileMenu ? mobileMenu.classList.contains("active") : false;
    setMobileMenu(!isOpen);
  }

  if (hamburger) hamburger.addEventListener("click", toggleMobileMenu);
  if (mobileClose) mobileClose.addEventListener("click", () => setMobileMenu(false));
  if (mobileMenuOverlay) mobileMenuOverlay.addEventListener("click", () => setMobileMenu(false));

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobileMenu && mobileMenu.classList.contains("active")) {
      setMobileMenu(false);
    }
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        setMobileMenu(false);
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          setTimeout(() => {
            targetSection.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }, 180);
        }
      }
    });
  });

  /* ===== THEME TOGGLE ===== */
  const themeToggle = document.getElementById("theme-toggle");
  const htmlElement = document.documentElement;

  const SUN_SVG =
    '<circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />';
  const MOON_SVG =
    '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />';

  const currentTheme =
    localStorage.getItem("theme") ||
    (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  htmlElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const activeTheme = htmlElement.getAttribute("data-theme");
      const newTheme = activeTheme === "dark" ? "light" : "dark";

      htmlElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    const svg = themeToggle.querySelector("svg");
    if (svg) {
      svg.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    }
    themeToggle.setAttribute("aria-pressed", String(theme === "light"));
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  /* ===== PROJECT FILTER ===== */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });
      this.classList.add("active");
      this.setAttribute("aria-pressed", "true");

      const filterValue = this.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const matches =
          filterValue === "all" || card.getAttribute("data-category") === filterValue;
        card.style.display = matches ? "flex" : "none";
      });
    });
  });

  /* ===== CONTACT FORM (Formspree) ===== */
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      // Elements & original button text
      const submitButton =
        contactForm.querySelector(".btn-submit") ||
        contactForm.querySelector('button[type="submit"]');
      const originalText = submitButton ? submitButton.innerHTML : null;

      // Get and trim values
      const name = (
        document.getElementById("name") || { value: "" }
      ).value.trim();
      const email = (
        document.getElementById("email") || { value: "" }
      ).value.trim();
      const subject = (
        document.getElementById("subject") || { value: "" }
      ).value.trim();
      const message = (
        document.getElementById("message") || { value: "" }
      ).value.trim();

      // Basic client-side validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!name || !email || !message) {
        showNotification("Please fill in name, email and message.", "error");
        return;
      }
      if (!emailRegex.test(email)) {
        showNotification("Please enter a valid email address.", "error");
        return;
      }

      // Disable button while sending
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      try {
        const formData = new FormData(contactForm);

        const response = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          showNotification(
            "Message sent. Thank you, I will reply soon.",
            "success"
          );
          contactForm.reset();
        } else {
          let data = null;
          try {
            data = await response.json();
          } catch (err) {
            // empty or non-JSON response
          }

          if (data && data.errors && data.errors.length) {
            const msg = data.errors.map((x) => x.message).join(" — ");
            showNotification(msg, "error");
          } else {
            showNotification(
              "Failed to send message. Please email nikhilxagr.ai@gmail.com directly.",
              "error"
            );
          }
        }
      } catch (err) {
        showNotification(
          "Network error. Please check your connection or email nikhilxagr.ai@gmail.com.",
          "error"
        );
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          if (originalText !== null) submitButton.innerHTML = originalText;
        }
      }
    });
  }

  /* ===== COPY EMAIL ACTION ===== */
  const copyButtons = document.querySelectorAll("[data-copy-email]");
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async function () {
      const emailText = this.getAttribute("data-copy-email");
      if (!emailText) return;
      try {
        await navigator.clipboard.writeText(emailText);
        const prevLabel = this.textContent;
        this.textContent = "Copied";
        showNotification(`Copied ${emailText}`, "success");
        setTimeout(() => {
          this.textContent = prevLabel;
        }, 1800);
      } catch (err) {
        showNotification(`Email: ${emailText}`, "info");
      }
    });
  });

  /* ===== NOTIFICATION SYSTEM ===== */
  function showNotification(message, type = "info") {
    const container =
      document.getElementById("notification-container") ||
      createNotificationContainer();
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    const span = document.createElement("span");
    span.textContent = message;

    const closeBtn = document.createElement("button");
    closeBtn.className = "notification-close";
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close notification");
    closeBtn.innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>';

    notification.appendChild(span);
    notification.appendChild(closeBtn);
    container.appendChild(notification);

    setTimeout(() => {
      notification.classList.add("show");
    }, 10);

    closeBtn.addEventListener("click", function () {
      closeNotification(notification);
    });

    setTimeout(() => {
      closeNotification(notification);
    }, 5000);
  }

  function createNotificationContainer() {
    const container = document.createElement("div");
    container.id = "notification-container";
    document.body.appendChild(container);
    return container;
  }

  function closeNotification(notification) {
    notification.classList.remove("show");
    setTimeout(() => {
      notification.remove();
    }, 200);
  }

  /* ===== BACK TO TOP ACTIONS ===== */
  const scrollTopButtons = document.querySelectorAll("[data-scroll-top]");
  scrollTopButtons.forEach((btn) => {
    btn.addEventListener("click", scrollToTop);
  });

  /* ===== EXTERNAL LINK HANDLING ===== */
  const externalLinks = document.querySelectorAll('a[target="_blank"]');
  externalLinks.forEach((link) => {
    link.setAttribute("rel", "noopener noreferrer");
  });
});

/* ===== UTILITY FUNCTIONS ===== */

// Scroll to top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Copy to clipboard
function copyToClipboard(text) {
  navigator.clipboard.writeText(text);
}

// Format date
function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}
