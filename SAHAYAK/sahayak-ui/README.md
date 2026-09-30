# IP-SAKTI Sahayak

A Vite + React implementation of the IP-SAKTI Sahayak landing page.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (defaults to http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # serve the production build locally to sanity-check it
```

The production build outputs to `dist/`.

## Project structure

```
index.html                 Vite entry HTML
src/
  main.jsx                 React root
  index.css                Global reset + design tokens (CSS custom properties)
  App.jsx                  Page composition
  components/
    Header.jsx / .css      Sticky nav, language pill, User ID button
    Hero.jsx   / .css      Headline, CTA, decorative brass diya illustrations
    AssistCards.jsx / .css "How Can We Assist You?" 4-card grid
    SourceCited.jsx / .css "Source-Cited Answers" 2-card grid
    ChatSidebar.jsx / .css "Ask Sahayak" launcher + sliding chat panel
    Footer.jsx / .css      Bottom strip
    Logo.jsx                Reusable lotus SVG mark
```

## Notes for production use

- `handleUserId` in `App.jsx` currently shows a placeholder alert — replace
  it with your real auth flow (redirect, modal, OAuth, etc.).
- `ChatSidebar.jsx` sends a static demo reply after a short delay — replace
  the `setTimeout` block with a real API call to your backend/LLM endpoint.
- Colors and type scale live in `src/index.css` as CSS custom properties
  (`--deep-green`, `--gold`, `--cream`, etc.) — change them there once and
  every component picks it up.
- No UI framework/dependency beyond React itself — easy to swap in Tailwind,
  a design system, or CSS Modules later if the codebase grows.
