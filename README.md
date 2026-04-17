# MovieNext

A movie discovery website built with Next.js and the TMDB API.

## What it does

- Shows trending movies of the week
- Displays movies by genre (Action, Comedy, Horror, Romance, Sci-Fi, Animation)
- Search for any movie by name
- Click on a movie to see its full details (poster, overview, rating, genres, runtime, cast)

## Tech used

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- TMDB API

## How to run

1. Clone the repo
2. Run `npm install`
3. Create a `.env.local` file and add your TMDB read access token:
   ```
   NEXT_PUBLIC_ACCESS_TOKEN=your_token_here
   ```
4. Run `npm run dev`
5. Open http://localhost:3000

## Project structure

```
app/
  page.tsx                  - Home page (trending + genres)
  search/page.tsx           - Search results page
  movie/[id]/page.tsx       - Movie detail page
  components/MovieCard.tsx  - Reusable movie card component
types/
  moviesType.ts             - Interfaces for movie list data
  movieDetailType.ts        - Interface for movie detail data
utils/
  index.ts                  - Base URL and access token
```
