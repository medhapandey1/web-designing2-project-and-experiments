# Zomato Clone

A responsive front-end clone of Zomato's homepage, built with **React** (Vite) and **Tailwind CSS**.

> This is a UI clone built for learning purposes only. All code was written from scratch (no source copied) and is not affiliated with Zomato Ltd. Restaurant/dish photos are sourced from Unsplash placeholders.

## Features

- Sticky navbar with mobile hamburger menu
- Hero section with location + dish/restaurant search bar
- Horizontally scrollable "Collections" card rail
- Horizontally scrollable "Top restaurant chains" rail with ratings
- App download / promo section
- Multi-column footer
- Fully responsive: mobile, tablet, and desktop breakpoints (Tailwind `md:` / `lg:`)

## Tech stack

- React 18
- Vite
- Tailwind CSS
- react-icons

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    ScrollSection.jsx
    Collections.jsx
    TopChains.jsx
    AppPromo.jsx
    Footer.jsx
  App.jsx
  main.jsx
  index.css
```

## Deployment

Deploy the `dist/` folder (after `npm run build`) to Vercel, Netlify, or GitHub Pages.

**Vercel:**
```bash
npm i -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# drag-and-drop the dist/ folder onto netlify.com/drop, or use the Netlify CLI
```

## Notes / what was skipped

- Backend functionality (login, live search, real restaurant data, cart, checkout) is out of scope per the assignment brief — this is a front-end-only clone.
- Images use free Unsplash stock photos as stand-ins for real restaurant photography.
