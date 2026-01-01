import { createContext, useState, useEffect, useContext } from "react";

const MovieContext = createContext();

export const useMoviecontext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const storedFavs = localStorage.getItem("favourites");
    if (storedFavs) {
      setFavourites(JSON.parse(storedFavs));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const addtofav = (movie) => {
    setFavourites(prev => [...prev, movie]);
  };

  const removefromfav = (movieId) => {
    setFavourites(prev => prev.filter(movie => movie.id !== movieId));
  };

  const isFavourite = (movieId) => {
    return favourites.some(movie => movie.id === movieId);
  };

  return (
    <MovieContext.Provider value={{ favourites, addtofav, removefromfav, isFavourite }}>
      {children}
    </MovieContext.Provider>
  );
};
