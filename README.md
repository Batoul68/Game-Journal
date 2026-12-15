# Game Journal [+..••]

Game Journal is a place to keep track of what you’re playing and write about it as you go. You can build a game library, rate and review games, create journal entries and upload screenshots of your favorite moments. I built it with React and TypeScript on the frontend and Java, Spring Boot, and PostgreSQL on the backend.

## Try it out

[Open Game Journal](https://game-journal-production-ea1b0f0b.up.railway.app/) and create an account or sign in with the demo account.

- **Username:** `demo`
- **Password:** `demo`

Once you’re in, open a game from the collection to see the overview, journal entries, DLC, and screenshot gallery.

## What you can do

- Add a game manually or search IGDB to fill in details like its cover, release year, genres, and description.
- Search for specific titles and sort by rating, title, and recently added. You can also filter your collection by play status.
- For each game, you can keep track of your hours played, rating, play status, and review.
- Open a game to see its overview, DLC, journal entries, and screenshot gallery.
- Write journal entries with or without a screenshot. Screenshots from your entries appear in the game’s gallery.
- See how many games you’ve added, your average rating, how your ratings are spread out, and which genres show up most often.

## How it works

### Frontend

The [frontend](frontend) is built with React and TypeScript and runs locally with Vite. I used React Router to give the collection and each game their own URLs, which makes it easy to open a game’s detail page directly. For the dashboard, I built the rating and genre charts with React and CSS Modules, sizing the bars based on the counts in the user’s collection.

### Backend and authentication

The [Spring Boot backend](backend) exposes REST endpoints for games, DLC, journal entries, and IGDB search. I used Spring Security for session-based login and CSRF protection. When the frontend sends a mutating request such as create, edit, or delete, it includes a CSRF token with the session.

### Games and DLC

PostgreSQL stores accounts, games, genres, and journal entries. I used the same data model for base games and DLC because they share fields like title, cover, and rating. Each DLC has a reference to its base game, so it can appear under that game in the library and still have its own details and journal entries.

### IGDB autofill

When you press 'Autofill' for a game in the add-game form, the frontend sends the title to Spring Boot. The backend gets a Twitch app token using the OAuth 2.0 client credentials flow and uses it to query IGDB. It reuses the token until it expires, and the Twitch credentials stay on the server.

### Journal images

When a journal entry includes a screenshot, the backend uploads the image to Supabase Storage. The gallery uses the images attached to journal entries, so adding a screenshot to an entry also makes it available in the gallery.

### Deployment

I deployed the app on Railway. The Dockerfile on the [deployment branch](https://github.com/Batoul68/Game-Journal/tree/deploy/game-journal) builds the React frontend and packages it with Spring Boot. In production, Spring Boot serves both the frontend and the API from the same origin.

## Run locally

You’ll need Java 27, Node.js 24, and Docker with Compose. The frontend runs on port `5173` and the API runs on port `8080`.

### Start PostgreSQL

From the repository root, start PostgreSQL and pgAdmin:

```sh
docker compose up -d
```

### Configure and start the backend

Set these environment variables in the terminal you’ll use to start Spring Boot:

- `TWITCH_CLIENT_ID` and `TWITCH_CLIENT_SECRET` for IGDB access
- `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, and `SUPABASE_STORAGE_BUCKET` for journal image storage

Then start the API:

```sh
cd backend
sh mvnw spring-boot:run
```

### Seed the database

Once the API has started and created the tables, open another terminal at the repository root. Run the seed script from the deployment branch to add the default account role and genre list:

```sh
git fetch origin deploy/game-journal
git show FETCH_HEAD:backend/src/main/resources/db/container-seed.sql |
  docker compose exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

### Start the frontend

From the repository root, run:

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Future Improvements

- Implement client-side image compression to reduce upload times and storage usage.
- Introduce direct uploads to Supabase using signed URLs to reduce backend overhead.
- Have the entry an image is associated with show in the gallery
- Add the ability to change the image when editing a journal entry.
