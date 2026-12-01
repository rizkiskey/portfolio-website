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

// ==========================================================================
// Projects pagination (one independent pager per category)
// ==========================================================================
const DEFAULT_PROJECTS_PER_PAGE = 3;

// Create a pagination button with a label and a click handler
function createPageButton(label, ariaLabel, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "pagination-btn";
  button.textContent = label;
  button.setAttribute("aria-label", ariaLabel);
  button.addEventListener("click", onClick);
  return button;
}

// Set up pagination for a single project category block
function initCategoryPagination(category) {
  const cards = Array.from(category.querySelectorAll(".project-card"));
  const nav = category.querySelector(".pagination");
  const perPage = Number(category.dataset.perPage) || DEFAULT_PROJECTS_PER_PAGE;
  const totalPages = Math.ceil(cards.length / perPage);
  let currentPage = 1;

  // One page or less: no pager needed
  if (totalPages <= 1) {
    nav.hidden = true;
    return;
  }

  // Show only the cards that belong to the current page
  function showCards() {
    const start = (currentPage - 1) * perPage;
    const end = start + perPage;
    cards.forEach((card, index) => {
      card.hidden = index < start || index >= end;
    });
  }

  // Rebuild the buttons so the active and disabled states stay correct
  function renderButtons() {
    nav.replaceChildren();

    const prev = createPageButton("Prev", "Previous page", () =>
      goToPage(currentPage - 1),
    );
    prev.disabled = currentPage === 1;
    nav.append(prev);

    for (let page = 1; page <= totalPages; page++) {
      const pageButton = createPageButton(String(page), `Page ${page}`, () =>
        goToPage(page),
      );
      if (page === currentPage) {
        pageButton.setAttribute("aria-current", "page");
      }
      nav.append(pageButton);
    }

    const next = createPageButton("Next", "Next page", () =>
      goToPage(currentPage + 1),
    );
    next.disabled = currentPage === totalPages;
    nav.append(next);
  }

  // Change page, then keep the category in view since the height may change
  function goToPage(page) {
    currentPage = Math.min(Math.max(page, 1), totalPages);
    showCards();
    renderButtons();
    category.scrollIntoView({ block: "start" });
  }

  // Initial render without scrolling
  showCards();
  renderButtons();
}

document.querySelectorAll(".project-category").forEach(initCategoryPagination);

// ==========================================================================
// Project category tabs
// ==========================================================================
const projectTabs = Array.from(document.querySelectorAll(".project-tab"));

// Show the panel that belongs to the selected tab and hide the others
function selectProjectTab(selectedTab, shouldFocus) {
  projectTabs.forEach((tab) => {
    const isSelected = tab === selectedTab;
    const panel = document.getElementById(tab.getAttribute("aria-controls"));

    tab.setAttribute("aria-selected", String(isSelected));
    // Roving tabindex: only the selected tab is reachable with the Tab key
    tab.tabIndex = isSelected ? 0 : -1;
    panel.hidden = !isSelected;
  });

  if (shouldFocus) {
    selectedTab.focus();
  }
}

projectTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectProjectTab(tab, false));

  // Keyboard support: arrow keys, Home, and End move between tabs
  tab.addEventListener("keydown", (event) => {
    let nextIndex = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % projectTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + projectTabs.length) % projectTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = projectTabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectProjectTab(projectTabs[nextIndex], true);
    }
  });
});
