# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based landing page for **筆墨紙硯工作室 (Hitsuboku Shiken Studio)**, a studio providing services for VTubers and content creators. The site is designed with a traditional Japanese/Chinese aesthetic and targets different client segments (individuals, enterprises, creators).

## Project Structure

The actual React application is located in the `hitsuboku-shiken-landing/` subdirectory, not in the repository root.

### Key Architecture

- **Frontend**: React 18 with functional components and hooks
- **Build Tool**: Vite with downgraded version for compatibility
- **Routing**: React Router DOM with basename `/Hitsuboku-Shiken-Studio/`
- **Styling**: Tailwind CSS via CDN with custom Japanese/Chinese theme configuration
- **Deployment**: GitHub Pages with automated CI/CD

### Code Organization

- `src/App.jsx`: Main application with router setup using `/Hitsuboku-Shiken-Studio` basename
- `src/components/`: Reusable components (Header navigation)
- `src/pages/`: Route-specific pages (Home, Individual, Enterprise, Creator)
- `src/styles/`: Custom CSS and theme configuration

## Development Commands

All commands must be run from the `hitsuboku-shiken-landing/` directory:

```bash
cd hitsuboku-shiken-landing

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Key Configuration Notes

- **Base URL**: The Vite config sets `base: '/Hitsuboku-Shiken-Studio/'` for GitHub Pages deployment
- **Router Basename**: React Router uses the same basename for routing consistency
- **Theme**: Custom Tailwind configuration with Japanese aesthetic colors (paper: #f7f3ed, ink: #2c2c2c, accent: #9b8579)
- **Fonts**: Noto Serif TC and Noto Serif JP for traditional typography
- **Vite Version**: Downgraded to v4.4.0 for compatibility reasons

## Deployment

The project uses GitHub Actions for automatic deployment to GitHub Pages on pushes to the main branch. The workflow builds from the `hitsuboku-shiken-landing/` directory and deploys the `dist/` folder.

## Language and Cultural Context

The site is primarily in Traditional Chinese (zh-Hant) with Japanese design influences. Content focuses on traditional calligraphy and brush work aesthetics, reflected in the styling and naming conventions.