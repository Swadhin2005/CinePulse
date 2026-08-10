import React from 'react'

const MovieCard = ({ movie, onSelect, isFavorite, onToggleFavorite }) => {
  const { title, vote_average, poster_path, release_date, original_language } = movie;

  return (
    <div
      className="movie-card group cursor-pointer relative"
      onClick={() => onSelect && onSelect(movie)}
    >
      <div className="relative overflow-hidden rounded-xl bg-slate-950/60 aspect-[2/3]">
        <img
          src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : '/no-movie.png'}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          loading="lazy"
        />

        {/* Dynamic Hover Action Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[2px] flex flex-col justify-end p-4">
          <button className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <span>▶</span> Watch Trailer
          </button>
        </div>

        {onToggleFavorite && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(movie);
            }}
            className={`card-heart-btn ${isFavorite ? 'active' : ''}`}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        )}
      </div>

      <div className="mt-3.5 flex flex-col justify-between flex-grow">
        <h3 title={title} className="group-hover:text-emerald-300 transition-colors duration-200">
          {title}
        </h3>

        <div className="content mt-2">
          <div className="rating">
            <img src="star.svg" alt="Star Rating" />
            <p>{vote_average ? vote_average.toFixed(1) : 'N/A'}</p>
          </div>

          <span>•</span>
          <p className="lang">{original_language || 'EN'}</p>

          <span>•</span>
          <p className="year">
            {release_date ? release_date.split('-')[0] : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
