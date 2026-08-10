import React, { useEffect, useState } from 'react'

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const MovieModal = ({ movie, onClose, isFavorite, onToggleFavorite }) => {
  const [trailerKey, setTrailerKey] = useState(null);
  const [movieDetails, setMovieDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!movie) return;

    const fetchMovieData = async () => {
      setIsLoading(true);
      setTrailerKey(null);
      setMovieDetails(null);

      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${API_KEY}`
        }
      };

      try {
        // Fetch detailed movie info
        const detailsRes = await fetch(`${API_BASE_URL}/movie/${movie.id}`, options);
        if (detailsRes.ok) {
          const detailsData = await detailsRes.json();
          setMovieDetails(detailsData);
        }

        // Fetch videos/trailers
        const videosRes = await fetch(`${API_BASE_URL}/movie/${movie.id}/videos`, options);
        if (videosRes.ok) {
          const videosData = await videosRes.json();
          const trailer = videosData.results?.find(
            (vid) => vid.site === 'YouTube' && (vid.type === 'Trailer' || vid.type === 'Teaser')
          ) || videosData.results?.find((vid) => vid.site === 'YouTube');

          if (trailer) {
            setTrailerKey(trailer.key);
          }
        }
      } catch (err) {
        console.error('Error loading movie details/trailer:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieData();
  }, [movie]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!movie) return null;

  const isAdultContent = movie.adult || movieDetails?.adult;

  const title = movieDetails?.title || movie.title || 'Movie Details';
  const overview = movieDetails?.overview || movie.overview || 'No synopsis available for this movie.';
  const voteAverage = movieDetails?.vote_average || movie.vote_average;
  const releaseYear = (movieDetails?.release_date || movie.release_date || '').split('-')[0];
  const genres = movieDetails?.genres || [];
  const runtime = movieDetails?.runtime;
  const tagline = movieDetails?.tagline;

  if (isAdultContent) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content text-center p-8 max-w-md" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
          <div className="py-6">
            <span className="text-5xl mb-4 block">🚫</span>
            <h2 className="text-xl font-bold text-red-500 mb-2">18+ Content Restricted</h2>
            <p className="text-gray-300 text-sm">
              This title is marked as adult content (18+) and cannot be displayed.
            </p>
            <button
              onClick={onClose}
              className="mt-6 px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-sm font-semibold transition-all"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="modal-media-container">
          {isLoading ? (
            <div className="modal-loading-placeholder">
              <p>Loading trailer & details...</p>
            </div>
          ) : trailerKey ? (
            <div className="video-responsive relative">
              <iframe
                src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
                title={`${title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div
              className="no-trailer-backdrop"
              style={{
                backgroundImage: movieDetails?.backdrop_path
                  ? `url(https://image.tmdb.org/t/p/w1280${movieDetails.backdrop_path})`
                  : movie.poster_path
                  ? `url(https://image.tmdb.org/t/p/w500${movie.poster_path})`
                  : 'none'
              }}
            >
              <div className="no-trailer-overlay">
                <p className="text-lg font-semibold text-white mb-1">No Direct Trailer Available</p>
                <p className="text-xs text-gray-400 mb-4 max-w-xs text-center">
                  TMDB has not registered a video clip for this specific movie.
                </p>
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' trailer')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yt-search-btn"
                >
                  ▶ Search Trailer on YouTube ↗
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="modal-body">
          <div className="modal-header-row">
            <div>
              <h2 className="modal-title">{title}</h2>
              {tagline && <p className="modal-tagline">"{tagline}"</p>}
            </div>

            <div className="flex items-center gap-3">
              <button
                className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                onClick={() => onToggleFavorite(movie)}
                title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              >
                {isFavorite ? '❤️ Saved' : '🤍 Add Favorite'}
              </button>
            </div>
          </div>

          <div className="modal-meta-row">
            {voteAverage ? (
              <span className="modal-badge rating">
                ⭐ {voteAverage.toFixed(1)}
              </span>
            ) : null}
            {releaseYear && <span className="modal-badge">{releaseYear}</span>}
            {runtime ? <span className="modal-badge">{runtime} min</span> : null}
            {(movieDetails?.original_language || movie.original_language) && (
              <span className="modal-badge uppercase">
                {movieDetails?.original_language || movie.original_language}
              </span>
            )}
          </div>

          {genres.length > 0 && (
            <div className="modal-genres">
              {genres.map((g) => (
                <span key={g.id} className="genre-tag">
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <div className="modal-synopsis">
            <h3>Synopsis</h3>
            <p>{overview}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
