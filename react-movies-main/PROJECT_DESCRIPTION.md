# 🎬 CinePulse — Next-Gen Movie Discovery Web Application

## 📌 Executive Summary

**CinePulse** is a modern, high-performance web application designed for discovering trending movies, searching popular films, filtering by genre, and watching embedded official trailers. Built using **React 18**, **Vite**, **Tailwind CSS v4**, and integrated with **The Movie Database (TMDB) API** and **Appwrite Cloud BaaS**, CinePulse provides an interactive, real-time movie exploration experience with dynamic search analytics and local watchlists.

---

## 🚀 Key Features & Architectural Highlights

### 1. 🔍 Real-Time Movie Search & Debouncing
- Integrated TMDB Search API with **500ms request debouncing** via `react-use` to minimize redundant API calls.
- Automated `AbortController` cancellation for previous pending HTTP requests to prevent race conditions during fast typing.
- Adult content filter enforcing family-friendly movie search results (`include_adult=false`).

### 2. 🔥 Dynamic Trending Searches (Powered by Appwrite BaaS)
- Every unique movie query entered by a user is automatically saved and incremented in an **Appwrite Database**.
- Computes real-time query popularity algorithms and returns top-ranked movie titles with custom poster thumbnails and numeric badges.
- Intelligent deduplication and search term validation prevents spam or single-character query pollution.

### 3. 🎥 Interactive Movie Detail Modal & Trailer Player
- Fullscreen modal dialog displaying comprehensive movie metadata:
  - Original title, tagline, synopsis overview, runtime, release date, and rating score.
  - Production genres, budget, revenue, and spoken languages.
- Direct integration with TMDB Video API to fetch official trailers and render them in a responsive **YouTube IFrame Embed Player**.

### 4. ❤️ Persistent Favorites & Watchlist Management
- Save and bookmark favorite movies directly to browser `localStorage`.
- Dedicated **"My Favorites"** tab allowing users to inspect, filter, and manage saved titles anytime without requiring external user login.

### 5. 🏷️ Genre Filtering & Paginated Discovery
- Quick selection pills for top genres (Action, Comedy, Drama, Horror, Sci-Fi, Animation, Thriller, etc.).
- Infinite "Load More" pagination supporting continuous movie catalog browsing.

### 6. 🎨 Premium Modern UI & UX Design
- Built with a sleek dark glassmorphism palette (`#030014`), glowing radial background patterns, and vibrant gradients.
- Custom typography utilizing Google Fonts (**DM Sans** & **Bebas Neue**).
- Floating scroll-to-top button with smooth scrolling behavior.

---

## 🛠️ Technology Stack

| Layer | Technology / Library | Purpose |
|---|---|---|
| **Frontend Framework** | React 18 (`react`, `react-dom`) | Component-driven SPA architecture |
| **Build Tooling** | Vite 6 | Lightning-fast HMR and optimized bundler |
| **Styling & UI** | Tailwind CSS v4 (`@tailwindcss/vite`) | Utility-first CSS engine with dark mode styling |
| **Backend-as-a-Service** | Appwrite Cloud SDK (`appwrite`) | Document database for search counts and trending queries |
| **External API** | TMDB REST API v3 | Movie discovery data, poster images, ratings & trailers |
| **State & Utilities** | `react-use` | Custom React hooks (`useDebounce`) |
| **Icons & Media** | SVG & TMDB Image CDN (`image.tmdb.org`) | High-res movie posters and visual icons |

---

## 📂 Project Structure

```
react-movies-main/
├── public/                     # Static public assets (logos, background images, hero assets)
│   ├── hero-bg.png
│   ├── hero.png
│   ├── star.svg
│   └── no-movie.png
├── src/                        # Main application source code
│   ├── assets/                 # SVGs and UI graphic assets
│   ├── components/             # Reusable React components
│   │   ├── GenreFilter.jsx     # Genre selection pills component
│   │   ├── MovieCard.jsx       # Individual movie poster & rating card
│   │   ├── MovieModal.jsx      # Modal popup with details & trailer player
│   │   ├── Search.jsx          # Debounced search bar input
│   │   └── Spinner.jsx         # Custom SVG loading indicator
│   ├── App.css                 # Custom component styling
│   ├── App.jsx                 # Primary application controller & state store
│   ├── appwrite.js             # Appwrite SDK client initialization & DB queries
│   ├── index.css               # Tailwind CSS v4 imports & custom design system tokens
│   └── main.jsx                # React DOM entry point
├── .env                        # Local environment variables (DO NOT COMMIT TO GIT)
├── .env.example                # Template for environment configuration
├── .gitignore                  # Git repository exclusion settings
├── eslint.config.js            # Code quality configuration
├── index.html                  # Main HTML template
├── package.json                # Dependency manifest & npm scripts
├── README.md                   # Complete developer guide and documentation
├── vercel.json                 # Vercel deployment & routing configuration
└── vite.config.js              # Vite bundler configuration
```


---

## ⚡ Environment & Setup Requirements

The project relies on four primary environment variables configured in a `.env` file at the root:

| Variable | Description |
|---|---|
| `VITE_TMDB_API_KEY` | TMDB API Read Access Token (Bearer Token) |
| `VITE_APPWRITE_PROJECT_ID` | Appwrite Cloud Project ID |
| `VITE_APPWRITE_DATABASE_ID` | Appwrite Database ID |
| `VITE_APPWRITE_COLLECTION_ID` | Appwrite Collection ID (for `searches`) |

### Appwrite Database Schema (`searches` collection)
To enable the **Trending Searches** feature, create a collection in Appwrite with the following attributes:

- `searchTerm` (String, required): Lowercase query string
- `title` (String, required): Primary movie title
- `count` (Integer, default `1`): Number of times searched
- `movie_id` (Integer, required): TMDB Movie ID
- `poster_url` (String, optional): Full URL for movie poster

---

## 📤 Pushing to GitHub (Step-by-Step)

To safely publish this project to GitHub without exposing sensitive credentials:

1. **Verify `.gitignore` Status**:
   Ensure `.env` and `node_modules` are ignored (run `git status` after initializing).

2. **Initialize Git Repository**:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit for CinePulse movie app"
   ```

3. **Link to GitHub Remote**:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<REPOSITORY_NAME>.git
   git push -u origin main
   ```

---

*CinePulse — Built for speed, discovery, and entertainment.*
