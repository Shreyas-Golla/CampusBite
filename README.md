# CampusBite

CampusBite is a student food court project. This first milestone is a **frontend-only student homepage prototype** built with React and Vite. It gives us a polished place to review the design before we add accounts, orders, or a backend.

## What is in this version

- Warm cream, white, and orange visual theme with a responsive food-first homepage.
- Search across dish names, descriptions, food types, categories, and cuisines.
- Category tiles, dietary filters, availability and preparation-time filters, and sorting.
- Twenty-five illustrative menu items with sample prices, descriptions, tags, and food photos.
- Saved-item buttons and an interactive sample basket. Checkout is deliberately not connected.
- No sign-in, database, order submission, real payment, or real QR payment is implemented.

The menu and prices are placeholders. A manager workflow can replace the sample menu later. The student login decision remains USN **or** college email with a password; that belongs to the later authentication phase.

## Run it on your computer

Install Node.js (which includes npm), then open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite. To make a production build later, run `npm run build`; `npm run preview` serves that build locally.

## Beginner guide: where to make changes

1. `src/data/menu.js` contains the starter food items and category tiles. Each food item keeps category, diet, cuisine, and tags separate, so a Chicken + Fast food filter can work without duplicating a dish.
2. `src/App.jsx` arranges the page and keeps the temporary search, filter, sort, and basket state.
3. `src/components/FoodCard.jsx` draws one food card. `src/components/FilterPanel.jsx` draws the detailed filter controls.
4. `src/styles.css` contains the colours, layout, responsive breakpoints, and small-screen styles.
5. `src/main.jsx` starts the React app; `index.html` provides its page shell and title.

## Project direction

The planned architecture is to keep the student experience separate from future cook and manager dashboards. After the homepage is reviewed, the next phases can add routing and login, then Supabase authentication/data, order workflows, and role-protected dashboards. Payment options can be represented as clearly labeled simulations until a real provider is deliberately integrated; this prototype does not process money or claim to.

## GitHub-ready

`.gitignore` keeps generated files and secrets out of commits. `.env.example` documents where future Supabase settings will go; keep real values in your private `.env` file and never commit them. Useful first commands once npm is available:

```bash
git status
git add .
git commit -m "Build CampusBite student homepage prototype"
```

Add your GitHub remote when you have created the repository, then push the commit to that remote.
