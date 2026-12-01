// ==========================================================================
// Project data
// To add a project, copy one object and change its fields.
// category: "backend" | "ai" | "frontend"
// thumb: blue | green | purple | orange | teal | pink | indigo
// demo is optional, leave it out when there is no live demo.
// The order of this array is the display order, so put your best projects first.
// ==========================================================================
const PROJECTS = [
  // ---------- Backend ----------
  {
    category: "backend",
    title: "Todo REST API",
    description:
      "A RESTful API for a todo list with full CRUD endpoints, proper HTTP status codes, and clear error handling.",
    tags: ["Node.js", "Express", "REST API"],
    thumb: "green",
    label: "Todo API",
    github: "https://github.com/rizkiskey/todo-rest-api",
  },
  {
    category: "backend",
    title: "Books REST API",
    description:
      "An API to manage a book collection with GET, POST, PUT, and DELETE endpoints under /books.",
    tags: ["REST API", "CRUD"],
    thumb: "blue",
    label: "Books API",
    github: "https://github.com/rizkiskey/books-rest-api",
  },
  {
    category: "backend",
    title: "Product Management API",
    description:
      "A CRUD API for products with id, name, price, stock, category, and description fields.",
    tags: ["REST API", "CRUD"],
    thumb: "teal",
    label: "Product API",
    github: "https://github.com/rizkiskey/product-api",
  },
  {
    category: "backend",
    title: "User Registration API",
    description:
      "A registration system with email validation, password rules, unique emails, password hashing, and database storage.",
    tags: ["Node.js", "Express", "Authentication"],
    thumb: "purple",
    label: "Register API",
    github: "https://github.com/rizkiskey/user-registration-api",
  },

  // ---------- AI ----------
  {
    category: "ai",
    title: "CLI Data Processor",
    description:
      "A command-line tool that reads CSV and JSON datasets, then cleans, validates, and processes the data.",
    tags: ["Python", "Pandas", "NumPy", "CLI"],
    thumb: "indigo",
    label: "Data CLI",
    github: "https://github.com/rizkiskey/cli-data-processor",
  },

  // ---------- Frontend ----------
  {
    category: "frontend",
    title: "Todo List App",
    description:
      "A task manager to add, edit, delete, and complete tasks, with data saved in the browser using localStorage.",
    tags: ["HTML", "CSS", "JavaScript"],
    thumb: "blue",
    label: "Todo App",
    github: "https://github.com/rizkiskey/todo-app",
    demo: "https://rizkiskey.github.io/todo-app",
  },
  {
    category: "frontend",
    title: "Admin Dashboard",
    description:
      "A responsive admin dashboard with a sidebar, navbar, statistics cards, and a user table.",
    tags: ["React", "CSS", "Responsive"],
    thumb: "orange",
    label: "Dashboard",
    github: "https://github.com/rizkiskey/admin-dashboard",
    demo: "https://rizkiskey.github.io/admin-dashboard",
  },
  {
    category: "frontend",
    title: "Login Page",
    description:
      "A responsive login page with client-side form validation and clear feedback messages.",
    tags: ["HTML", "CSS", "JavaScript"],
    thumb: "pink",
    label: "Login",
    github: "https://github.com/rizkiskey/login-page",
    demo: "https://rizkiskey.github.io/login-page",
  },
  {
    category: "frontend",
    title: "Registration Form",
    description:
      "A registration form with field validation, password confirmation, and success and error messages.",
    tags: ["React", "Form Validation"],
    thumb: "purple",
    label: "Register",
    github: "https://github.com/rizkiskey/registration-form",
  },
  {
    category: "frontend",
    title: "Product Catalog",
    description:
      "A product catalog page with name search, category filter, price sorting, and pagination.",
    tags: ["JavaScript", "Search & Filter"],
    thumb: "teal",
    label: "Catalog",
    github: "https://github.com/rizkiskey/product-catalog",
  },
];
