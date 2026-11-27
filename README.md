# Kerala Trails: Travel & Tourism Destination Explorer

A frontend-only travel package explorer built for the **Aaroh Industry Immersion Programme (AIIP), Task 1**.
React + Tailwind CSS, local JSON data, client-side routing and `localStorage`. No backend.

**Live site:** _add your deployed URL here_

## Features

- **Explore (`/`)**: real-time search by title or location, category filter pills (All, Hill Station, Beach, Heritage, Adventure), sort by price or rating, responsive card grid.
- **Package detail (`/package/:id`)**: overview, highlights, day-wise itinerary, inclusions and exclusions, price per person, "Book This Trip".
- **Booking (`/book/:id`)**: traveler counter, start-date picker, live subtotal + 5% GST + grand total, form validation. Submitting redirects to `/book/:id/confirmed/:ref`, a booking reference summary.
- **Saved trips (`/saved`)**: bookmarked trips persisted in `localStorage`, with a live count badge in the navbar.
- Mobile-first layout tested at 375px, 768px and 1280px (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Project structure

```
src/
  components/   Navbar, PackageCard, SearchBar, CategoryPills, SortSelect, BookmarkButton, ...
  context/      SavedContext.jsx   (saved IDs + localStorage sync)
  data/         packages.json      (8 curated packages)
  pages/        Home, PackageDetail, Booking, Confirmation, Saved, NotFound
  utils/        format.js (INR, dates, cost math), bookings.js (localStorage)
```

## Deploy

- **Vercel**: import the GitHub repo. `vercel.json` already rewrites all routes to `index.html`.
- **Netlify**: import the repo (build command `npm run build`, publish directory `dist`). `public/_redirects` handles deep links.
- **GitHub Pages**: needs a hash router or a 404.html fallback, so Vercel or Netlify is simpler.

## Notes

- Images load from Unsplash. If one fails to load, the card falls back to a coloured placeholder showing the location.
- Bookings are simulated: nothing leaves the browser and no payment is taken.
