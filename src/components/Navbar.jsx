import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      {/* Brand */}
      <div className="text-2xl font-bold">
        <Link to="/">Movie App</Link>
      </div>

      {/* Links */}
      <div className="flex gap-6">
        <Link 
          to="/" 
          className="hover:text-yellow-400 transition-colors duration-200"
        >
          Home
        </Link>
        <Link 
          to="/fav" 
          className="hover:text-yellow-400 transition-colors duration-200"
        >
          Favourite
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
