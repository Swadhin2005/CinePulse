import React from 'react'

const GENRES = [
  { id: '', name: 'All' },
  { id: '28', name: 'Action' },
  { id: '12', name: 'Adventure' },
  { id: '16', name: 'Animation' },
  { id: '35', name: 'Comedy' },
  { id: '80', name: 'Crime' },
  { id: '18', name: 'Drama' },
  { id: '14', name: 'Fantasy' },
  { id: '27', name: 'Horror' },
  { id: '878', name: 'Sci-Fi' },
  { id: '53', name: 'Thriller' }
];

const GenreFilter = ({ selectedGenre, onSelectGenre }) => {
  return (
    <div className="genre-filter-container">
      <div className="genre-chips flex flex-row overflow-x-auto gap-2 py-3 hide-scrollbar">
        {GENRES.map((genre) => (
          <button
            key={genre.id}
            onClick={() => onSelectGenre(genre.id)}
            className={`genre-chip ${selectedGenre === genre.id ? 'active' : ''}`}
          >
            {genre.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GenreFilter;
