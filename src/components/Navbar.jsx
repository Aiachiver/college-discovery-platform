import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white px-8 py-4 shadow-md">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          College Discovery Platform
        </h1>

        <div className="flex gap-6">
          <Link to="/" className="hover:text-gray-200">
            Home
          </Link>

          <Link
            to="/compare"
            className="hover:text-gray-200"
          >
            Compare
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;