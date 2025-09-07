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

  const currentTheme = localStorage.getItem("theme") || "dark";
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
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      projectCards.forEach((card) => {
        // Hide all cards first
        card.style.display = "none";
        card.style.animation = "none";

        // Show cards based on filter
        setTimeout(() => {
          if (
            filterValue === "all" ||
            card.getAttribute("data-category") === filterValue ||
            card.getAttribute("data-category") === "all"
          ) {
            card.style.display = "block";
            card.style.animation = "fadeInUp 0.6s ease forwards";
          }
        }, 10);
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

      // Disable button + show spinner
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.innerHTML =
          '<i class="fas fa-spinner fa-spin"></i> Sending...';
      }

      try {
        // Use FormData so Formspree receives the fields as a normal form post
        const formData = new FormData(contactForm);

        const response = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json", // tells Formspree we expect JSON back
          },
        });

        if (response.ok) {
          // success
          showNotification(
            "✅ Message sent — thank you! I'll get back to you soon.",
            "success"
          );
          contactForm.reset();
          console.log("Formspree response ok");
        } else {
          // response not ok — try to parse error info
          let data = null;
          try {
            data = await response.json();
          } catch (err) {
            // not JSON or empty
          }

          if (data && data.errors && data.errors.length) {
            const msg = data.errors.map((x) => x.message).join(" — ");
            showNotification(msg, "error");
            console.warn("Formspree errors:", data.errors);
          } else {
            showNotification(
              "❌ Failed to send message. Please try again later.",
              "error"
            );
            console.warn(
              "Formspree non-ok response",
              response.status,
              response.statusText
            );
          }
        }
      } catch (err) {
        // network or CORS error
        showNotification(
          "⚠ Network error — please check your connection and try again.",
          "error"
        );
        console.error("Form submission error:", err);
      } finally {
        // restore button state
        if (submitButton) {
          submitButton.disabled = false;
          if (originalText !== null) submitButton.innerHTML = originalText;
        }
      }
    });
  }

  /* ===== NOTIFICATION SYSTEM ===== */
  function showNotification(message, type = "info") {
    const container =
      document.getElementById("notification-container") ||
      createNotificationContainer();
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close" aria-label="Close notification">
                <i class="fas fa-times"></i>
            </button>
        `;

    container.appendChild(notification);

    // Show notification
    setTimeout(() => {
      notification.classList.add("show");
    }, 10);

    // Close button
    notification
      .querySelector(".notification-close")
      .addEventListener("click", function () {
        closeNotification(notification);
      });

    // Auto close after 5 seconds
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
    }, 300);
  }

  /* ===== SCROLL ANIMATIONS ===== */
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe all sections
  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(section);
  });

  /* ===== TYPING EFFECT (Optional Enhancement) ===== */
  const heroSubtitle = document.querySelector(".hero-subtitle");
  if (heroSubtitle) {
    const originalText = heroSubtitle.textContent;
    const words = originalText.split(" | ");
    let currentIndex = 0;

    function typeWriter() {
      heroSubtitle.style.opacity = "0";
      setTimeout(() => {
        heroSubtitle.textContent = words[currentIndex];
        heroSubtitle.style.opacity = "1";
        currentIndex = (currentIndex + 1) % words.length;
      }, 300);
    }

    // Uncomment to enable typing effect
    // setInterval(typeWriter, 3000);
  }

  /* ===== LAZY LOADING IMAGES ===== */
  const images = document.querySelectorAll("img[loading='lazy']");
  const imageObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.src; // Trigger load
          img.classList.add("loaded");
          imageObserver.unobserve(img);
        }
      });
    },
    {
      rootMargin: "50px",
    }
  );

  images.forEach((img) => imageObserver.observe(img));

  /* ===== PREVENT EMPTY FORM SUBMISSION ===== */
  const formInputs = document.querySelectorAll(
    "input[required], textarea[required]"
  );
  formInputs.forEach((input) => {
    input.addEventListener("invalid", function (e) {
      e.preventDefault();
      this.classList.add("error");
      showNotification(`Please fill in the ${this.name} field`, "error");
    });

    input.addEventListener("input", function () {
      this.classList.remove("error");
    });
  });

  /* ===== EXTERNAL LINK HANDLING ===== */
  const externalLinks = document.querySelectorAll('a[target="_blank"]');
  externalLinks.forEach((link) => {
    link.setAttribute("rel", "noopener noreferrer");
  });

  /* ===== PERFORMANCE OPTIMIZATION ===== */
  // Debounce scroll event
  let scrollTimeout;
  window.addEventListener(
    "scroll",
    function () {
      if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
      }
      scrollTimeout = window.requestAnimationFrame(function () {
        // Scroll-based animations
      });
    },
    { passive: true }
  );

  console.log("✅ Portfolio loaded successfully!");
});

/* ===== UTILITY FUNCTIONS ===== */

// Smooth scroll to top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Copy to clipboard
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showNotification("Copied to clipboard!", "success");
  });
}

// Format date
function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}
