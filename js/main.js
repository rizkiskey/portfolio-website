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
// Projects: render cards from data, search, and paginate each category
// ==========================================================================
const DEFAULT_PROJECTS_PER_PAGE = 6;

// Create an element with an optional class name and text
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

// Create a link that opens in a new tab
function createProjectLink(label, url) {
  const link = createElement("a", "", label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

// Build one project card from a project object
function createProjectCard(project) {
  const card = createElement("article", "project-card");

  const thumb = createElement(
    "div",
    `project-thumb thumb-${project.thumb}`,
    project.label,
  );
  thumb.setAttribute("aria-hidden", "true");

  const body = createElement("div", "project-body");
  body.append(
    createElement("h4", "project-title", project.title),
    createElement("p", "project-description", project.description),
  );

  const tags = createElement("ul", "project-tags");
  project.tags.forEach((tag) => tags.append(createElement("li", "", tag)));
  body.append(tags);

  const links = createElement("div", "project-links");
  links.append(createProjectLink("GitHub", project.github));
  if (project.demo) {
    links.append(createProjectLink("Live Demo", project.demo));
  }
  body.append(links);

  card.append(thumb, body);
  return card;
}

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

// Build the page numbers to show: first, last, and the current page with its
// neighbors. Skipped ranges become "…" so the pager stays short.
function getPageItems(currentPage, totalPages) {
  const visible = new Set([
    1,
    totalPages,
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ]);
  const pages = [...visible]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const items = [];
  pages.forEach((page, index) => {
    const previous = pages[index - 1];

    if (previous !== undefined) {
      if (page - previous === 2) {
        // A single skipped page is shown instead of an ellipsis
        items.push(previous + 1);
      } else if (page - previous > 2) {
        items.push("…");
      }
    }

    items.push(page);
  });

  return items;
}

// Draw the pager buttons for the current state
function renderPagination(nav, currentPage, totalPages, onChange) {
  nav.replaceChildren();
  nav.hidden = totalPages <= 1;

  if (totalPages <= 1) {
    return;
  }

  const prev = createPageButton("‹", "Previous page", () =>
    onChange(currentPage - 1),
  );
  prev.disabled = currentPage === 1;
  nav.append(prev);

  getPageItems(currentPage, totalPages).forEach((item) => {
    if (item === "…") {
      const ellipsis = createElement("span", "pagination-ellipsis", "…");
      ellipsis.setAttribute("aria-hidden", "true");
      nav.append(ellipsis);
      return;
    }

    const pageButton = createPageButton(String(item), `Page ${item}`, () =>
      onChange(item),
    );
    if (item === currentPage) {
      pageButton.setAttribute("aria-current", "page");
    }
    nav.append(pageButton);
  });

  const next = createPageButton("›", "Next page", () =>
    onChange(currentPage + 1),
  );
  next.disabled = currentPage === totalPages;
  nav.append(next);
}

// Set up one category panel: render its cards, search, and pager
function initProjectCategory(panel) {
  const grid = panel.querySelector(".projects-grid");
  const nav = panel.querySelector(".pagination");
  const searchInput = panel.querySelector(".project-search");
  const emptyMessage = panel.querySelector(".project-empty");
  const perPage = Number(panel.dataset.perPage) || DEFAULT_PROJECTS_PER_PAGE;
  const allProjects = PROJECTS.filter(
    (project) => project.category === panel.dataset.category,
  );
  let visibleProjects = allProjects;
  let currentPage = 1;

  // Render the cards of the current page and refresh the pager
  function render() {
    const totalPages = Math.ceil(visibleProjects.length / perPage);
    const start = (currentPage - 1) * perPage;

    grid.replaceChildren(
      ...visibleProjects.slice(start, start + perPage).map(createProjectCard),
    );
    emptyMessage.hidden = visibleProjects.length > 0;
    renderPagination(nav, currentPage, totalPages, goToPage);
  }

  // Change page, then keep the panel in view since the height may change
  function goToPage(page) {
    currentPage = page;
    render();
    panel.scrollIntoView({ block: "start" });
  }

  // Filter by title, description, or tags while typing
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    visibleProjects = allProjects.filter((project) =>
      [project.title, project.description, ...project.tags]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
    currentPage = 1;
    render();
  });

  render();
}

document.querySelectorAll(".project-category").forEach(initProjectCategory);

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
