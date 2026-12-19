# Horizon Travel

Horizon Travel is a responsive travel and tourism website built with React and
JavaScript. It pairs an editorial visual style with destination discovery,
curated sample itineraries, and frontend-only demo booking tools.

> **Demo notice:** This project does not make real travel reservations, send
> contact messages, process payments, or deliver newsletter emails. Demo booking
> requests are stored only in the current browser.

## Features

- Responsive homepage with destination search interface, featured destinations,
  sample journeys, brand story, testimonials, and newsletter demo form.
- Destination catalog with search, region and travel-style filters, sorting,
  detail pages, highlights, travel tips, galleries, and related destinations.
- Travel package catalog with filters and sorting, detailed itineraries,
  accommodation information, inclusions, and destination links.
- About page describing Horizon Travel's story, mission, vision, and travel
  principles.
- Contact page with sample contact details and a locally validated demo form.
  Successful submission displays a confirmation but does not send or store the
  message.
- Demo booking form with React Hook Form and Zod validation, estimated totals,
  confirmation pages, and booking history persisted in browser LocalStorage.
- Shared responsive navigation and footer, route-specific page metadata, and
  image fallbacks when remote photography cannot load.

## Technology

- React 19 and JavaScript (JSX)
- Vite 8
- React Router DOM
- Tailwind CSS 3
- Lucide React icons
- Framer Motion
- React Hook Form and Zod

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

From the project directory, install dependencies and start the development
server:

```sh
npm install
npm run dev
```

Vite prints a local URL in the terminal (usually `http://localhost:5173`).

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run lint` | Run Oxlint on the project. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |

To check a production build locally:

```sh
npm run lint
npm run build
npm run preview
```

## Pages and routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/destinations` | Destination discovery |
| `/destinations/:destinationId` | Destination details |
| `/packages` | Travel package discovery |
| `/packages/:packageId` | Travel package details |
| `/booking` | Demo booking form |
| `/booking/confirmation/:bookingReference` | Demo booking confirmation |
| `/booking/history` | Saved demo bookings in this browser |
| `/about` | About Horizon Travel |
| `/contact` | Contact form and sample contact details |

Unknown routes show a not-found page. The Vercel rewrite configuration supports
direct visits and refreshes on client-side routes.

## Project structure

```text
src/
├── assets/                 # Local assets
├── components/
│   ├── home/               # Homepage sections
│   ├── layout/             # Shared navigation, page layout, and footer
│   └── ui/                 # Buttons, cards, containers, and shared UI
├── data/                   # Destination, package, and homepage content
├── hooks/                  # Shared React hooks
├── pages/                  # Route-level page components
├── routes/                 # React Router configuration
├── styles/                 # Tailwind entry point and global styles
└── utils/                  # Validation, formatting, pricing, and storage helpers
```

Destination and package content is maintained separately from page
presentation in `src/data/destinations.js` and `src/data/packages.js`.

## Demo data and external assets

- Demo booking records are stored in browser LocalStorage. They are not shared
  between browsers or devices and can be removed by clearing this site's
  browser storage.
- The contact and newsletter forms only validate and display local feedback;
  they do not transmit or persist submitted information.
- Photography is loaded from Unsplash and fonts from Google Fonts, so those
  assets require an internet connection. Image components display a visual
  fallback if a remote image fails.
- Contact information and testimonial content are illustrative sample content.

## Deploy to Vercel

1. Push the project to a Git provider supported by Vercel.
2. Import the repository in Vercel and use the detected **Vite** framework
   preset.
3. Use `npm install` as the install command, `npm run build` as the build
   command, and `dist` as the output directory.
4. Deploy. The included `vercel.json` rewrites requests to the app entry point
   so React Router routes work on direct visits and refreshes.

No environment variables are required. Deployment is not performed by this
project's setup.
