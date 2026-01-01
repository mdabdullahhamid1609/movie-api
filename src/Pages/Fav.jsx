import { useMoviecontext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"

const Fav = () => {
  const { favourites } = useMoviecontext()

  if (favourites.length > 0) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Your Favourites</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {favourites.map(movie => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          No favourite movies
        </h2>
        <p className="text-gray-600">
          Start adding your favourite movies
        </p>
      </div>
    </div>
  )
}

export default Fav
