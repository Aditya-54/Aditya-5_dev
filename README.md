# Aditya Sharma: Portfolio

**Live:** https://aditya-54.github.io/Aditya-5_dev/

An interactive portfolio for recruiters and engineers. It shows deployed work, not just repos.

## Features

- **Role lens.** Pick what you're hiring for (Java & Backend, Full-Stack, GenAI & ML, Data Science, Product) and the
  tagline, projects, skills and experience re-focus. The choice is saved in the URL, so a tailored view can be shared:
  `…/Aditya-5_dev/?for=backend`
- **Live in production.** Every deployed project in a browser frame. Hover to scroll the real screenshot, or click to
  use the live site inside the page, with a desktop/mobile toggle.
- **Case studies.** 23 projects with searchable tech, generated cover art for backend/ML work, and detailed write-ups.
- **Command palette.** Press `Ctrl/⌘ + K` to jump to any section or project, switch the role lens, or toggle the theme.
- **Live GitHub activity.** Repo count, stars, language breakdown and recent pushes from the GitHub API.
- **Signal Lab.** An interactive Fourier-series synthesiser.
- Dark/light themes, responsive down to 360px, keyboard-accessible modals.

## Stack

React 18 · Vite · Tailwind CSS · Framer Motion · lucide-react · GitHub Pages

## Develop

```bash
npm install
npm run dev       # local dev server
npm run deploy    # build + publish to the gh-pages branch
```

All content (projects, experience, skills) lives in [`src/data/content.js`](src/data/content.js).
Project screenshots live in `public/shots/`.
