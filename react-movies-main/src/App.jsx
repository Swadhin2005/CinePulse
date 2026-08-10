import { useEffect, useState, useRef } from 'react'
import Search from './components/Search.jsx'
import Spinner from './components/Spinner.jsx'
import MovieCard from './components/MovieCard.jsx'
import GenreFilter from './components/GenreFilter.jsx'
import MovieModal from './components/MovieModal.jsx'
import { useDebounce } from 'react-use'
import { getTrendingMovies, updateSearchCount } from './appwrite.js'

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [searchTerm, setSearchTerm] = useState('');

  const [movieList, setMovieList] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMorePages, setHasMorePages] = useState(true);

  const [selectedGenre, setSelectedGenre] = useState('');
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'favorites'

  const [showScrollTop, setShowScrollTop] = useState(false);

  const abortControllerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('movie_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('movie_favorites', JSON.stringify(favorites));
    } catch (err) {
      console.error('Failed to save favorites to localStorage:', err);
    }
  }, [favorites]);

  const toggleFavorite = (movie) => {
    if (!movie) return;
    setFavorites((prev) => {
      const exists = prev.some((m) => m.id === movie.id);
      if (exists) {
        return prev.filter((m) => m.id !== movie.id);
      } else {
        return [...prev, movie];
      }
    });
  };

  const isFavorite = (movieId) => favorites.some((m) => m.id === movieId);

  // Debounce search input
  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm])

  const fetchMovies = async (query = '', genreId = '', pageNum = 1, isLoadMore = false) => {
    // Cancel previous pending search request to prevent race conditions
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    if (isLoadMore) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
    }
    setErrorMessage('');

    try {
      const trimmedQuery = query.trim();
      let endpoint = '';
      if (trimmedQuery) {
        endpoint = `${API_BASE_URL}/search/movie?query=${encodeURIComponent(trimmedQuery)}&page=${pageNum}&include_adult=false`;
      } else {
        endpoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc&page=${pageNum}&include_adult=false`;
        if (genreId) {
          endpoint += `&with_genres=${genreId}`;
        }
      }

      const response = await fetch(endpoint, {
        ...API_OPTIONS,
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }

      const data = await response.json();

      const rawResults = data.results || [];
      const results = rawResults.filter((movie) => !movie.adult);
      setHasMorePages(pageNum < (data.total_pages || 1));

      if (isLoadMore) {
        setMovieList((prev) => [...prev, ...results]);
      } else {
        setMovieList(results);
      }

      if (trimmedQuery && pageNum === 1 && results.length > 0 && trimmedQuery.length >= 2) {
        updateSearchCount(trimmedQuery, results[0])
          .then(() => loadTrendingMovies())
          .catch((err) => console.error('Background search count update error:', err));
      }
    } catch (error) {
      if (error.name === 'AbortError') return;
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Error fetching movies. Please try again later.');
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }

  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();
      setTrendingMovies(movies || []);
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
      setTrendingMovies([]);
    }
  }

  useEffect(() => {
    setPage(1);
    fetchMovies(debouncedSearchTerm, selectedGenre, 1, false);
  }, [debouncedSearchTerm, selectedGenre]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    if (value.trim()) {
      setSelectedGenre('');
    }
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMovies(debouncedSearchTerm, selectedGenre, nextPage, true);
  };

  const handleGenreSelect = (genreId) => {
    setSelectedGenre(genreId);
    setSearchTerm('');
    setActiveTab('all');
  };

  const handleTrendingClick = (trendingItem) => {
    setSelectedMovie({
      id: trendingItem.movie_id,
      title: trendingItem.title || trendingItem.searchTerm,
      poster_path: trendingItem.poster_url?.replace('https://image.tmdb.org/t/p/w500', '') || ''
    });
  };

  return (
    <main>
      {/* Top Brand Navbar */}
      <nav className="navbar">
        <div className="brand-logo" onClick={() => { setSearchTerm(''); setSelectedGenre(''); setActiveTab('all'); }}>
          <div className="brand-icon">🎬</div>
          <span className="brand-title">
            Cine<span className="text-gradient">Pulse</span>
          </span>
        </div>
      </nav>

      <div className="pattern"/>

      <div className="wrapper">
        <header>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold mb-4 tracking-wide uppercase shadow-inner">
            ✨ Next-Gen Movie Discovery
          </div>

          <h1>Discover <span className="text-gradient">Unlimited Movies</span> Without The Hassle</h1>

          <p className="mt-3 text-gray-400 text-sm sm:text-base max-w-xl text-center font-normal">
            Explore trending blockbusters, search thousands of titles, and watch embedded trailers instantly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/20 text-xs font-semibold text-emerald-200/90 backdrop-blur-md flex items-center gap-1.5 shadow-sm">
              🍿 Unlimited Catalog
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/20 text-xs font-semibold text-emerald-200/90 backdrop-blur-md flex items-center gap-1.5 shadow-sm">
              🔥 Real-Time Trends
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/20 text-xs font-semibold text-emerald-200/90 backdrop-blur-md flex items-center gap-1.5 shadow-sm">
              ▶ Embedded Trailers
            </span>
          </div>

          <Search searchTerm={searchTerm} setSearchTerm={handleSearchChange} />

          <GenreFilter
            selectedGenre={selectedGenre}
            onSelectGenre={handleGenreSelect}
          />
        </header>

        {!searchTerm && trendingMovies && trendingMovies.length > 0 && (
          <section className="trending">
            <h2>🔥 Trending Searches</h2>

            <ul>
              {trendingMovies.map((movie, index) => (
                <li
                  key={movie.$id || index}
                  onClick={() => handleTrendingClick(movie)}
                  className="cursor-pointer group"
                  title={`Click to watch trailer for ${movie.title || movie.searchTerm}`}
                >
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt={movie.title || movie.searchTerm} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="all-movies mt-12">
          <div className="flex flex-row items-center justify-between flex-wrap gap-4 mb-6">
            <h2>
              {activeTab === 'all'
                ? searchTerm
                  ? `Search Results for "${searchTerm}"`
                  : selectedGenre
                  ? 'Filtered Movies'
                  : 'All Movies'
                : 'My Favorites'}
            </h2>

            <div className="tab-buttons">
              <button
                className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All Movies
              </button>
              <button
                className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
                onClick={() => setActiveTab('favorites')}
              >
                ❤️ Favorites ({favorites.length})
              </button>
            </div>
          </div>

          {activeTab === 'favorites' ? (
            favorites.length === 0 ? (
              <div className="empty-favorites">
                <p className="text-gray-400 text-lg">No favorite movies saved yet.</p>
                <p className="text-sm text-gray-500 mt-1">Click the ❤️ heart icon on any movie card or trailer modal to add it to your watchlist!</p>
              </div>
            ) : (
              <ul className="grid grid-cols-1 gap-5 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {favorites.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onSelect={setSelectedMovie}
                    isFavorite={isFavorite(movie.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </ul>
            )
          ) : isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : movieList.length === 0 ? (
            <p className="text-gray-400">No movies found matching your search criteria.</p>
          ) : (
            <>
              <ul className="grid grid-cols-1 gap-5 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {movieList.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onSelect={setSelectedMovie}
                    isFavorite={isFavorite(movie.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </ul>

              {hasMorePages && !searchTerm && (
                <div className="load-more-container mt-10 text-center">
                  <button
                    onClick={handleLoadMore}
                    disabled={isLoadingMore}
                    className="load-more-btn"
                  >
                    {isLoadingMore ? 'Loading More...' : 'Load More Movies'}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          isFavorite={isFavorite(selectedMovie.id)}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer font-black text-base border border-emerald-300 flex items-center justify-center"
          title="Scroll to Top"
          aria-label="Scroll to Top"
        >
          ↑
        </button>
      )}
    </main>
  )
}

export default App
