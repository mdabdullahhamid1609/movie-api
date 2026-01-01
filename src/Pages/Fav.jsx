
import { useMoviecontext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"
const Fav = () => {
  const {favourites} =useMoviecontext()
  if (favourites) {
    return(
      <div>
        <h2>your favourites</h2>
        <div>
          {favourites.map((movie, i)=>{
           return <MovieCard movie={movie} key={movie.id}/>
          })}
        </div>
      </div>
    )
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">No favourite movies</h2>
        <p className="text-gray-600">Start adding your favourite movies</p>
      </div>
    </div>
  )
}

export default Fav
