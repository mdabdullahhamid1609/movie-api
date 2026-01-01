import React from 'react'
import { useMoviecontext } from '../contexts/MovieContext'

const MovieCard = ({ movie }) => {
  const { isFavourite, removefromfav, addtofav } = useMoviecontext();

  const favourite = isFavourite(movie.id);

  const onclickFav = (e) => {
    e.preventDefault();
    favourite ? removefromfav(movie.id) : addtofav(movie);
  };

  return (
    <div className="max-w-xs bg-white rounded-lg shadow-lg overflow-hidden m-1">
      <div className="relative">
        <img
          src={movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : 'https://via.placeholder.com/500x750?text=No+Image'}
          alt={movie.title}
          className="w-full h-64 object-cover"
        />

        <div className="absolute top-2 right-2">
          <button
            onClick={onclickFav}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition ${
              favourite ? "bg-red-600" : "bg-red-400"
            }`}
          >
            ♡
          </button>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold">{movie.title}</h3>
        <p className="text-gray-500">{movie.release_date}</p>
      </div>
    </div>
  )
}

export default MovieCard;
