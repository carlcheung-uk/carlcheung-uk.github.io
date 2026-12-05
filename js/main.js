// LinkedIn: replace "#" with the full profile URL.
// The button then opens that URL in a new tab.
// If the value is "#" or empty, the button is hidden.
const LINKEDIN_URL = "https://www.linkedin.com/in/hf-c-uk/";

(function () {
  const link = document.querySelector("[data-linkedin]");
  const contactNote = document.querySelector("[data-contact-note]");
  if (link) {
    const url = String(LINKEDIN_URL || "").trim();
    const placeholder = url === "" || url === "#";

    if (placeholder) {
      link.hidden = true;
      link.setAttribute("aria-hidden", "true");
      link.removeAttribute("href");
      if (contactNote) {
        contactNote.textContent = "For work, please find me on GitHub.";
      }
    } else {
      link.hidden = false;
      link.removeAttribute("aria-hidden");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      if (contactNote) {
        contactNote.textContent = "For work, please use GitHub or LinkedIn.";
      }

      if (!link.querySelector(".visually-hidden")) {
        const note = document.createElement("span");
        note.className = "visually-hidden";
        note.textContent = " (opens in a new tab)";
        link.appendChild(note);
      }
    }
  }

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  if (!toggle || !nav) return;

  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Menu";
  }

  function openMenu() {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.textContent = "Close";
  }

  toggle.addEventListener("click", function () {
    if (toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
    } else {
      openMenu();
    }
  });

  nav.querySelectorAll("a").forEach(function (item) {
    item.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  const desktop = window.matchMedia("(min-width: 860px)");
  function onChange(event) {
    if (event.matches) closeMenu();
  }
  if (typeof desktop.addEventListener === "function") {
    desktop.addEventListener("change", onChange);
  } else if (typeof desktop.addListener === "function") {
    desktop.addListener(onChange);
  }
})();
