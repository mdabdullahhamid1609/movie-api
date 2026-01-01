import MovieCard from './components/MovieCard'
import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Fav from './Pages/Fav'
import Navbar from './components/Navbar'
import { MovieProvider } from './contexts/MovieContext'

function App() {
  return (
    <>
  <MovieProvider>
    
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fav" element={<Fav />} />
      </Routes>
    </BrowserRouter>
   </MovieProvider>

    </>
  )
}

export default App
