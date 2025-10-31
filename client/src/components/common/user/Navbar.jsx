import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, LayoutDashboard } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import Cookies from "js-cookie";
import { navbarLinks, Colors } from "../../../utils/Data";
import logo from "../../../assets/logo/LOGO.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRef = useRef(null);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Dashboard route based on role
  const handleDashboard = () => {
    if (user?.role === "admin") {
      navigate("/admin-dashboard");
    } else {
      navigate("/user-dashboard");
    }
    setDropdownOpen(false);
  };

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4 sm:px-6 md:px-8 lg:px-0">
        <Link to="/" className="flex items-center space-x-2">
          <img
            src={logo}
            alt="Kenya Logo"
            className="h-14 md:h-16 lg:h-18 w-auto"
          />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden xl:flex space-x-6 xl:space-x-8 font-medium">
          {navbarLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.path}
                style={
                  location.pathname === link.path
                    ? {
                        backgroundColor: Colors.primary,
                        color: "white",
                        padding: "0.5rem 0.75rem",
                        borderRadius: "0.375rem",
                      }
                    : {}
                }
                className={`transition ${
                  location.pathname !== link.path ? Colors.hover : ""
                }`}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* ✅ If user logged in show dropdown */}
        {user ? (
          <div
            className="hidden xl:flex items-center gap-3 relative"
            ref={dropdownRef}
          >
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2 rounded-full hover:shadow-md hover:bg-gray-50 transition-all duration-200 ease-in-out"
            >
              <div
                className="text-white rounded-full p-2 shadow-sm"
                style={{ backgroundColor: Colors.primary }}
              >
                <User size={18} />
              </div>
              <span className="font-medium text-gray-800">
                {user?.name?.split(" ")[0] || "User"}
              </span>
              <svg
                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-12 bg-white border border-gray-100 rounded-2xl shadow-lg w-52 overflow-hidden z-50 transform transition-all duration-200 ease-in-out">
                <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                  <p className="text-sm text-gray-700">Signed in as</p>
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {user?.email || "user@email.com"}
                  </p>
                </div>

                <button
                  onClick={handleDashboard}
                  className="w-full text-left px-5 py-3 hover:bg-blue-50 flex items-center gap-2 text-gray-700 font-medium transition"
                >
                 <LayoutDashboard size={18} style={{ color: Colors.primary }} />{" "}
                  Dashboard
                </button>
              </div>
            )}
          </div>
        ) : (
          // ✅ Login / Signup (default)
          <div className="hidden xl:flex gap-3">
            <Link
              to="/login"
              style={{ backgroundColor: Colors.primary }}
              className="text-white px-4 py-2 rounded-md font-medium hover:opacity-90 transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md font-medium hover:bg-gray-300 transition"
            >
              Sign Up
            </Link>
          </div>
        )}

        {/* Hamburger */}
        <button
          className="xl:hidden p-2 text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          ref={menuRef}
          className="xl:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-4"
        >
          {navbarLinks.map((link) => (
            <Link
              key={link.id}
              to={link.path}
              style={
                location.pathname === link.path
                  ? {
                      backgroundColor: Colors.primary,
                      color: "white",
                      padding: "0.5rem 0.75rem",
                      borderRadius: "0.375rem",
                    }
                  : {}
              }
              className={`block px-3 py-2 rounded-md transition duration-200 ${
                location.pathname !== link.path
                  ? "text-gray-800 hover:text-blue-600"
                  : ""
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.title}
            </Link>
          ))}

          {/* ✅ Only Dashboard for logged-in users */}
          {user ? (
            <div className="flex flex-col gap-3">
              <button
                onClick={handleDashboard}
                className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium transition hover:opacity-90"
              >
                Dashboard
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <Link
                to="/login"
                style={{ backgroundColor: Colors.primary }}
                className="text-white px-4 py-2 rounded-md font-medium hover:opacity-90 transition"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md font-medium hover:bg-gray-300 transition"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
