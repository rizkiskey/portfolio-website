// ==========================================================================
// Mobile navigation menu
// ==========================================================================
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const mobileQuery = window.matchMedia("(max-width: 768px)");

// Open or close the menu and keep aria-expanded in sync for screen readers
function setMenuOpen(isOpen) {
  navMenu.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
}

// Toggle the menu when the hamburger button is clicked
navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

// Close the menu after the user picks a link
navMenu.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Close the menu with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});

// Reset the menu state when the screen grows back to desktop size
mobileQuery.addEventListener("change", (event) => {
  if (!event.matches) {
    setMenuOpen(false);
  }
});

// ==========================================================================
// Active nav link (scroll spy)
// ==========================================================================
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

// Highlight the nav link that matches the given section id
function setActiveLink(sectionId) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("is-active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// A section counts as "current" when it crosses a thin band near the top
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  },
  { rootMargin: "-35% 0px -60% 0px" },
);

sections.forEach((section) => sectionObserver.observe(section));

// Edge case: at the very bottom of the page, always highlight the last section
window.addEventListener(
  "scroll",
  () => {
    const reachedBottom =
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;

    if (reachedBottom) {
      setActiveLink("contact");
    }
  },
  { passive: true },
);

// ==========================================================================
// Dark mode
// ==========================================================================
const themeToggle = document.getElementById("theme-toggle");
const THEME_KEY = "theme";
const root = document.documentElement;

// Read the saved theme, or null if none is saved or storage is blocked
function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null;
  }
}

// Save the user's choice, ignoring storage errors
function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // Nothing to do, the theme still works for this visit
  }
}

// Apply a theme and keep the button state in sync for screen readers
function applyTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

// Sync the button with the theme already set by the inline script in <head>
applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

// Switch theme when the button is clicked and remember the choice
themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  saveTheme(nextTheme);
});

// Follow system theme changes, but only if the user has not chosen manually
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", (event) => {
    if (!getSavedTheme()) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });
