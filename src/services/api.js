import axios from "axios";


const API_KEY = "e5159fa4223e49382bf90b9277a35711"
const BASE_URL = "https://api.themoviedb.org/3"

const api = axios.create({
    baseUrl: BASE_URL,
    params: {
        api_key: API_KEY,
    },
});

export const getPopularMovies = async ()=>{
    const result = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await result.json()
    return data.results
};
export const searchMovies = async (query)=>{
    const result = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await result.json()
    return data.results
};
