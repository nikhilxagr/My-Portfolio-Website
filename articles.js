// ===================================
// ARTICLES PAGE INTERACTIONS
// ===================================

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search-input");
  const categoryButtons = document.querySelectorAll(".category-btn");
  const articleCards = document.querySelectorAll(".article-card");
  const noResults = document.getElementById("no-results");
  const newsletterForm = document.getElementById("newsletter-form");

  let activeCategory = "all";
  let searchQuery = "";

  function applyArticleFilters() {
    let visibleCount = 0;

    articleCards.forEach((card) => {
      const title = (card.querySelector("h3")?.textContent || "").toLowerCase();
      const excerpt = (card.querySelector(".article-excerpt")?.textContent || "").toLowerCase();
      const category = (card.getAttribute("data-category") || "").toLowerCase();

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch =
        !searchQuery ||
        title.includes(searchQuery) ||
        excerpt.includes(searchQuery) ||
        category.includes(searchQuery);

      const isVisible = matchesCategory && matchesSearch;
      card.style.display = isVisible ? "flex" : "none";
      if (isVisible) visibleCount++;
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? "flex" : "none";
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      searchQuery = e.target.value.trim().toLowerCase();
      applyArticleFilters();
    });
  }

  categoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      categoryButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });
      this.classList.add("active");
      this.setAttribute("aria-pressed", "true");
      activeCategory = (this.getAttribute("data-category") || "all").toLowerCase();
      applyArticleFilters();
    });
  });

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const emailInput = this.querySelector('input[type="email"]');
      const submitButton = this.querySelector('button[type="submit"]');
      const originalText = submitButton ? submitButton.innerHTML : null;
      const email = (emailInput?.value || "").trim();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showArticleToast("Please enter a valid email address.", "error");
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Subscribing...";
      }

      try {
        const response = await fetch(newsletterForm.action, {
          method: "POST",
          body: new FormData(newsletterForm),
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          showArticleToast("Subscribed. Thank you for joining.", "success");
          newsletterForm.reset();
        } else {
          showArticleToast(
            "Unable to subscribe right now. Email nikhilxagr.ai@gmail.com directly.",
            "error"
          );
        }
      } catch (err) {
        showArticleToast(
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

  function showArticleToast(message, type) {
    let container = document.getElementById("notification-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "notification-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `notification ${type || "info"}`;

    const textSpan = document.createElement("span");
    textSpan.textContent = message;

    const closeBtn = document.createElement("button");
    closeBtn.className = "notification-close";
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close notification");
    closeBtn.innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>';

    toast.appendChild(textSpan);
    toast.appendChild(closeBtn);
    container.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 10);

    const dismiss = () => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 200);
    };

    closeBtn.addEventListener("click", dismiss);
    setTimeout(dismiss, 5000);
  }
});
