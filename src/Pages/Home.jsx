import React, { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard';
import { getPopularMovies, searchMovies } from '../services/api';

const Home = () => {
  const [search, setSearch] = useState("")
  const [movies, setMovies] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
 

  useEffect(()=>{
  const loadpopularmovies = async ()=>{
    try {
      const populatmovies = await getPopularMovies()
      setMovies(populatmovies)
    } catch (error) {
      console.log(error);
      setError("failed to load movies")
    } finally {
      setLoading(false)
    }
  }
  loadpopularmovies(); // ✅ call the function
}, [])


const searchmovies = searchMovies()
  
  // const movies = [
  //   { id: 1, title: "John Wick", release_date: "2023" },
  //   { id: 2, title: "John j rambo", release_date: "2023" },
  //   { id: 3, title: "Arnold Classic", release_date: "2023" },
  //   { id: 4, title: "Sdfghjk", release_date: "2023" },
  // ]
    // const movies = getPopularMovies()
  const handlesearch = async (e) => {
    e.preventDefault()
    if(!search.trim()) return
    if(loading) return
    setLoading(true)
    try {
      const searchResults = await searchMovies(search)
      setMovies(searchResults)
      setError(null)
      
    } catch (error) {
      console.log(error);
      setError("failed to fetch moviees..................")
      
    } finally{
      setLoading(false)
    }
    setSearch("")
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Search Form */}
      <form 
        onSubmit={handlesearch} 
        className="flex justify-center items-center mb-6 gap-2"
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search for movies"
          className="border-2 border-gray-400 rounded-lg p-2 w-72 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition-colors"
        >
          Submit
        </button>
      </form>
      {/* Error / Loading */}
      {loading && <p className="text-center mb-4">Loading movies...</p>}
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}


      {/* Movies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default Home
