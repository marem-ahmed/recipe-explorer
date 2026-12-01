import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-orange-500">
          Recipe<span className="text-gray-800">Explorer</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-gray-700 hover:text-orange-500 transition"
          >
            Home
          </Link>

          <Link
            to="/categories"
            className="text-gray-700 hover:text-orange-500 transition"
          >
            Categories
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
