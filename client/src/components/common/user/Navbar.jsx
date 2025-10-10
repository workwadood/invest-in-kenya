import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { navbarLinks, Colors } from "../../../utils/Data";
import logo from "../../../assets/logo/LOGO.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4 sm:px-6 md:px-8 lg:px-0">
        <div className="flex">
          <Link className="flex items-center space-x-2">
            <img
              src={logo}
              alt="Kenya Logo"
              className="h-14 md:h-16 lg:h-18 w-auto"
            />
          </Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden xl:flex space-x-6 xl:space-x-8 font-medium">
          {navbarLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.path}
                style={
                  location.pathname === link.path
                    ? { backgroundColor: Colors.primary, color: "white", padding: "0.5rem 0.75rem", borderRadius: "0.375rem" }
                    : {}
                }
                className={`transition ${location.pathname !== link.path ? Colors.hover : ""}`}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Login + Sign Up */}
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
                  ? { backgroundColor: Colors.primary, color: "white", padding: "0.5rem 0.75rem", borderRadius: "0.375rem" }
                  : {}
              }
              className={`block px-3 py-2 rounded-md transition duration-200 ${
                location.pathname !== link.path ? "text-gray-800 hover:text-blue-600" : ""
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.title}
            </Link>
          ))}

          <div className="flex flex-col gap-3">
            <Link
              to="/login"
              style={{ backgroundColor: Colors.primary }}
              className="text-white px-4 py-2 rounded-md font-medium transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg w-full text-center"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md font-medium transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg w-full text-center"
              onClick={() => setIsOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
