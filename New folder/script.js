document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");

  // Mobile navigation
  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navbar.classList.toggle("show");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navbar.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Highlight the current navigation section
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveLink() {
    let currentSection = "home";

    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 180) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(function (link) {
      const isActive = link.getAttribute("href") === "#" + currentSection;
      link.classList.toggle("active", isActive);
    });
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  // Expand and collapse service and project descriptions
  document.querySelectorAll(".accordion-title").forEach(function (button) {
    button.addEventListener("click", function () {
      const content = button.nextElementSibling;

      if (!content) return;

      const isOpen = content.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));

      const symbol = button.querySelector("span");
      if (symbol) {
        symbol.textContent = isOpen ? "−" : "＋";
      }
    });
  });

  // Search contact information
  const contactSearch = document.getElementById("contactSearch");
  const contactCards = document.querySelectorAll(".contact-card");
  const noResults = document.getElementById("noResults");

  if (contactSearch) {
    contactSearch.addEventListener("input", function () {
      const searchValue = contactSearch.value.trim().toLowerCase();
      let matches = 0;

      contactCards.forEach(function (card) {
        const searchableText =
          (card.innerText + " " + (card.dataset.search || "")).toLowerCase();

        const isMatch = searchableText.includes(searchValue);
        card.hidden = !isMatch;

        if (isMatch) matches++;
      });

      if (noResults) {
        noResults.hidden = matches !== 0;
      }
    });
  }

  // Automatic copyright year
  const currentYear = document.getElementById("currentYear");
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Back to top button
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", function () {
      backToTop.classList.toggle("show", window.scrollY > 400);
    });

    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // Scroll reveal animation
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(function (element) {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add("visible");
    });
  }

  console.log("IT Portfolio successfully loaded.");
});