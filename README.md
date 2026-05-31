# Movie Tracker Frontend

This frontend is built with Next.js App Router and Tailwind CSS for CSE552 Mini Project 2. It lets users browse movies, filter them by status, add new movies, open a detail page, mark a movie as watched, delete a movie, and add reviews from the UI.

## Pages

- `/` home page introducing the app
- `/movies` list page with data fetching, loading state, error state, and status filter
- `/movies/new` form page for creating a movie
- `/movies/[id]` detail page for updating and reviewing a movie

## Run locally

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` before starting the app.
