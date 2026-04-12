import { Link, useLocation, useNavigate } from "react-router-dom";
import { isLoggedIn, logout } from "../utils/auth";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); // logout ke baad Home page
  };

  const isActive = (path) =>
    location.pathname === path
      ? "text-indigo-400 border-b-2 border-indigo-400"
      : "text-gray-300 hover:text-white";

  return (
    <nav className="bg-gray-900 px-6 py-4 flex justify-between items-center shadow-lg">
      {/* Logo / Title */}
      <Link to="/" className="text-white text-xl font-bold tracking-wide">
        AI House Predictor
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center space-x-6 text-sm font-medium">
        {/* Home always visible */}
        <Link
          to="/"
          className={`pb-1 transition-all duration-300 ${isActive("/")}`}
        >
          Home
        </Link>

        {!isLoggedIn() && (
          <>
            <Link
              to="/login"
              className={`pb-1 transition-all duration-300 ${isActive("/login")}`}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className={`pb-1 transition-all duration-300 ${isActive("/signup")}`}
            >
              Signup
            </Link>
          </>
        )}

        {isLoggedIn() && (
          <>
            <Link
              to="/predict"
              className={`pb-1 transition-all duration-300 ${isActive("/predict")}`}
            >
              Predict
            </Link>

            <Link
              to="/history"
              className={`pb-1 transition-all duration-300 ${isActive("/history")}`}
            >
              History
            </Link>

            <Link
              to="/city-analysis"
              className={`pb-1 transition-all duration-300 ${isActive(
                "/city-analysis"
              )}`}
            >
              City Analysis
            </Link>

            <Link
              to="/model"
              className={`pb-1 transition-all duration-300 ${isActive("/model")}`}
            >
              Model
            </Link>

            <Link
              to="/about"
              className={`pb-1 transition-all duration-300 ${isActive("/about")}`}
            >
              About
            </Link>

            <button
              onClick={handleLogout}
              className="ml-3 bg-red-500 px-4 py-1.5 rounded text-white hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
