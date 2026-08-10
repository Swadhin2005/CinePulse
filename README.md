<div align="center">
  <br />
  <h1>🎬 CinePulse — Next-Gen Movie Discovery App</h1>
  <p><b>Explore popular movies, track real-time trending queries with Appwrite, filter by genres, save favorites, and watch official trailers seamlessly.</b></p>

  <div>
    <img src="https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
    <img src="https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Appwrite_BaaS-FD366E?style=for-the-badge&logo=appwrite&logoColor=white" alt="Appwrite" />
    <img src="https://img.shields.io/badge/TMDB_API-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=white" alt="TMDB API" />
  </div>
  <br />
</div>

---

## 📋 Table of Contents

- [🤖 Introduction](#-introduction)
- [⚙️ Tech Stack](#️-tech-stack)
- [🔋 Features](#-features)
- [📂 Project Directory Structure](#-project-directory-structure)
- [🤸 Quick Start & Local Setup](#-quick-start--local-setup)
- [🔐 Environment Variables & Appwrite Backend Setup](#-environment-variables--appwrite-backend-setup)
- [📤 Safe GitHub Deployment Guide](#-safe-github-deployment-guide)
- [📜 License & Acknowledgments](#-license--acknowledgments)

---

## 🤖 Introduction

**CinePulse** is an intuitive single-page web application built with **React 18**, **Vite**, **Tailwind CSS v4**, **The Movie Database (TMDB) API**, and **Appwrite Cloud**. It allows users to search through thousands of movies, discover real-time trending search queries tracked via Appwrite database analytics, filter catalog movies by genre, watch embedded official trailers, and curate their personal favorites list saved securely in browser storage.

---

## ⚙️ Tech Stack

- **[React.js 18](https://react.dev/)**: Frontend user interface library powering dynamic component rendering and state management.
- **[Vite 6](https://vite.dev/)**: Next-generation frontend tooling providing ultra-fast dev builds and Hot Module Replacement (HMR).
- **[Tailwind CSS v4](https://tailwindcss.com/)**: Utility-first CSS engine configured with modern design tokens, custom font variables, and smooth animations.
- **[Appwrite Cloud](https://appwrite.io/)**: Backend-as-a-Service (BaaS) tracking search query analytics and dynamic trending rankings.
- **[TMDB API](https://developer.themoviedb.org/reference/intro/getting-started)**: RESTful external movie database for search, discovery, metadata, and trailer videos.
- **[React-Use](https://github.com/streamich/react-use)**: Utility hooks library utilized for search input request debouncing.

---

## 🔋 Features

✨ **Real-Time Debounced Movie Search**: Type to search with a built-in `500ms` debounce and `AbortController` cancellation to prevent race conditions and unnecessary network traffic.

🔥 **Appwrite-Powered Trending Searches**: Tracks unique search query occurrences in Appwrite database and dynamically lists the top trending titles with poster artwork and rank indicators.

▶️ **Embedded Trailer & Movie Detail Modal**: Click on any movie card or trending poster to open an interactive modal displaying detailed synopsis, genres, budget/revenue stats, vote score, and an embedded YouTube trailer.

🏷️ **Interactive Genre Filtering**: Select pills for top movie genres (Action, Comedy, Drama, Horror, Sci-Fi, Animation, etc.) to immediately refine the catalog.

❤️ **Personal Favorites Watchlist**: Bookmark favorite titles with a single click. Favorites persist across browser sessions using `localStorage`.

🔄 **Infinite Pagination ("Load More")**: Easily browse beyond page 1 with smooth paginated loading controls.

📱 **Responsive Glassmorphism UI**: Beautiful dark mode palette with responsive grid layouts for mobile, tablet, and desktop devices.

---

## 📂 Project Directory Structure

```text
CinePulse/
├── public/                     # Static assets & icons
│   ├── hero-bg.png
│   ├── hero.png
│   ├── star.svg
│   └── no-movie.png
├── src/                        # React Application Source Code
│   ├── assets/                 # SVGs and UI media
│   ├── components/             # Reusable React components
│   │   ├── GenreFilter.jsx     # Genre selection pills component
│   │   ├── MovieCard.jsx       # Individual movie poster card & heart button
│   │   ├── MovieModal.jsx      # Modal popup with details & embedded YouTube trailer
│   │   ├── Search.jsx          # Debounced search bar component
│   │   └── Spinner.jsx         # Custom loading spinner
│   ├── App.css                 # Custom layout styling
│   ├── App.jsx                 # Main state manager & page flow logic
│   ├── appwrite.js             # Appwrite SDK client & database helper functions
│   ├── index.css               # Tailwind CSS v4 styling rules & theme tokens
│   └── main.jsx                # DOM entry point
├── .env                        # Local secret keys (ignored by git)
├── .env.example                # Template file for environment variables
├── .gitignore                  # Git tracking rules
├── PROJECT_DESCRIPTION.md      # Detailed technical architecture specification
├── package.json                # Dependency manifest & npm scripts
├── README.md                   # Developer documentation & setup guide
├── vercel.json                 # Vercel deployment & routing configuration
└── vite.config.js              # Vite bundler configuration
```

---

## 🤸 Quick Start & Local Setup

### Prerequisites

Ensure you have the following software installed locally:
- **Node.js** (v18.0.0 or higher recommended)
- **npm** (Package manager included with Node.js)
- **Git**

### Installation Steps

1. **Navigate to project directory**:
   ```bash
   cd react-movies-main
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the `react-movies-main` root folder (see below for configuration details).

4. **Launch Local Development Server**:
   ```bash
   npm run dev
   ```

5. **Open Browser**:
   Navigate to `http://localhost:5173` to interact with CinePulse.

---

## 🔐 Environment Variables & Appwrite Backend Setup

### 1. Configure `.env` File

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Set the following keys inside `.env`:

```env
VITE_TMDB_API_KEY=your_tmdb_read_access_token
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_DATABASE_ID=your_appwrite_database_id
VITE_APPWRITE_COLLECTION_ID=your_appwrite_collection_id
```

### 2. Appwrite Collection Setup (`searches`)

In your [Appwrite Console](https://cloud.appwrite.io/):
1. Create a **Database** and note its **Database ID**.
2. Create a **Collection** named `searches` and note its **Collection ID**.
3. Set Collection Permissions to allow **Create**, **Read**, **Update** access for `Role: Any` (or your authenticated policy).
4. Add the following **Attributes**:

| Attribute Name | Type | Key Details |
|---|---|---|
| `searchTerm` | String (size: 255) | Required, store lowercase query string |
| `title` | String (size: 255) | Required, store movie title |
| `count` | Integer | Required, default value `1` |
| `movie_id` | Integer | Required, store TMDB movie ID |
| `poster_url` | String (size: 500) | Optional, full URL of movie poster artwork |

---

## 📤 Safe GitHub Deployment Guide

Before committing or pushing to GitHub, verify that your `.gitignore` ignores sensitive `.env` files:

1. **Check Git Status**:
   ```bash
   git status
   ```
   *Verify `.env` is NOT listed under untracked files.*

2. **Initialize Git & Commit**:
   ```bash
   git init
   git add .
   git commit -m "feat: complete CinePulse movie app implementation"
   ```

3. **Push to Remote Repository**:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

---

## 🌐 Deploying to Vercel

CinePulse is optimized for instant deployment on [Vercel](https://vercel.com).

### Option 1: Via Vercel Dashboard (Recommended)

1. **Push your code to GitHub** following the steps above.
2. Log in to [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New" ➔ "Project"**.
3. Select and import your GitHub repository.
4. Vercel will automatically detect **Vite** as the framework preset and populate `vercel.json`.
5. Expand the **Environment Variables** section and add the following keys from your `.env`:
   - `VITE_TMDB_API_KEY`
   - `VITE_APPWRITE_PROJECT_ID`
   - `VITE_APPWRITE_DATABASE_ID`
   - `VITE_APPWRITE_COLLECTION_ID`
6. Click **Deploy**. Vercel will build and publish your project instantly.

### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

---

## 📜 License & Acknowledgments

- Data provided by **[The Movie Database (TMDB)](https://www.themoviedb.org/)**.
- Analytics backend powered by **[Appwrite Cloud](https://appwrite.io/)**.
- Built with ❤️ using **React** & **Tailwind CSS**.