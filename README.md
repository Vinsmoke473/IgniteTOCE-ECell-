# TOCE-VentureHub (IgniteTOCE-ECell)

The web portal for the Entrepreneurship Cell (E-Cell) of The Oxford
College of Engineering (TOCE), Bengaluru — a single-page site showcasing
the cell's events, team, and startup activities to students.

## What's on the site

- **Hero** — introduction to the E-Cell
- **About** — what the cell does and why it exists
- **Events** — bootcamps, ideation challenges, pitch competitions, and
  speaker sessions
- **Team** — student coordinators and core committee
- **Contact** — how to reach the cell

Animations use Framer Motion with scroll-triggered reveals
(`react-intersection-observer`), and Swiper powers carousels.

## Tech stack

- **Framework:** React 18 + TypeScript, built with Vite
- **Styling:** Tailwind CSS 3 + PostCSS
- **Animation:** Framer Motion, Swiper
- **Icons:** lucide-react
- **Linting:** ESLint 9 (flat config)

## Running it

The app lives in the `TOCE_ECELL-ecell/` folder.

```bash
cd TOCE_ECELL-ecell
npm install
npm run dev      # start the Vite dev server
npm run build    # production build
npm run lint     # ESLint
```

Requires Node.js 18+.

## Project structure

```text
TOCE_ECELL-ecell/
├── src/
│   ├── App.tsx            # Page composition
│   └── components/        # Navbar, Hero, About, Events,
│                          # Team, Contact, Footer
├── index.html
├── tailwind.config.js
└── vite.config.ts
```

## Honest limitations

- Content (events, team members) is hard-coded in the components; there
  is no CMS or backend.
- This is a student-built site for a college cell, maintained as a
  portfolio project.

## Author

K L Nithin — [github.com/Vinsmoke473](https://github.com/Vinsmoke473)
