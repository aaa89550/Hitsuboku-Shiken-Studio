# Project Overview

This project is a landing page for **筆墨紙硯工作室 (Hitsuboku Shiken Studio)**, a studio that provides services for VTubers and content creators. The website is designed to attract and inform potential clients about the studio's offerings.

**Key Technologies:**

*   **Frontend:** React
*   **Build Tool:** Vite
*   **Routing:** React Router
*   **Styling:** CSS (with some utility classes that suggest Tailwind CSS might be in use, but it's not explicitly listed as a dependency)

**Project Structure:**

The main application code is located in the `hitsuboku-shiken-landing` directory.

*   `hitsuboku-shiken-landing/src/App.jsx`: The main application component that sets up the routing.
*   `hitsuboku-shiken-landing/src/components/`: Contains reusable components like the `Header`.
*   `hitsuboku-shiken-landing/src/pages/`: Contains the different pages of the website, such as `Home`, `Individual`, `Enterprise`, and `Creator`.
*   `hitsuboku-shiken-landing/package.json`: Defines the project's dependencies and scripts.

# Building and Running

To work with this project, you need to be in the `hitsuboku-shiken-landing` directory.

**1. Install Dependencies:**

```bash
cd hitsuboku-shiken-landing
npm install
```

**2. Run the Development Server:**

```bash
npm run dev
```

This will start a local development server, and you can view the website in your browser.

**3. Build for Production:**

```bash
npm run build
```

This will create a `dist` directory with the optimized production build of the website.

**4. Preview the Production Build:**

```bash
npm run preview
```

This will start a local server to preview the production build.

# Development Conventions

*   The project uses functional components with hooks.
*   Routing is handled by `react-router-dom`.
*   The code is written in JSX.
*   The project follows a standard React project structure.
