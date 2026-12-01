# Personal Portfolio Website

A responsive personal portfolio website built with semantic HTML, CSS Flexbox, and CSS Grid. It showcases my background, skills, and projects as an AI Fullstack Engineer, combining AI engineering with full stack development.

**Live demo:** https://rizkiskey.github.io/portfolio-website/

## Features

- Semantic HTML structure (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Responsive layout for mobile, tablet, and desktop
- Layouts built with CSS Flexbox and CSS Grid
- Smooth scrolling navigation with an active link indicator
- Hover effects on links, buttons, and cards
- Skills grouped into Backend, AI, and Frontend, each with its tools
- Projects organized into Backend, AI, and Frontend tabs, each with its own pagination
- Dark mode that follows the system theme and remembers the user's choice
- Accessible navigation: ARIA attributes, keyboard support, and reduced motion support

## Sections

1. Navbar with logo and menu
2. Hero
3. About me
4. Skills (Backend, AI, Frontend)
5. Projects (Backend, AI, and Frontend tabs)
6. Contact
7. Footer

## Tech Stack

- HTML5
- CSS3 (custom properties, Flexbox, Grid, media queries)
- Vanilla JavaScript (mobile menu, scroll spy, pagination, project tabs, theme toggle)

## Project Structure

```
portfolio-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
├── .gitignore
└── README.md
```

## Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/rizkiskey/portfolio-website.git
   ```
2. Open the folder:
   ```bash
   cd portfolio-website
   ```
3. Open `index.html` in your browser. No build step is required.

## Customization

- **Add a project:** copy an existing `<article class="project-card">` block into the matching category in `index.html`. Pagination updates automatically.
- **Change the page size:** edit the `data-per-page` attribute on a `.project-category` element (default is 3 projects per page).
- **Change colors:** edit the CSS variables at the top of `css/style.css`. Dark theme colors live under `:root[data-theme="dark"]`.

## Deployment

This site is deployed with GitHub Pages from the `main` branch.

## Author

**Mochamad Rizki**

- Email: rizkiskey@gmail.com
- GitHub: https://github.com/rizkiskey
- LinkedIn: https://www.linkedin.com/in/rizkiskey
