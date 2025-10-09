import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navbarLinks, Colors } from "../../../utils/Data";
import logo from "../../../assets/logo/LOGO.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50 ">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6 lg:px-0">
        {/* Logo */}
        <div className="flex">
          <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Kenya Logo" className="h-16 lg:h-18 w-auto" />
          </Link>
        </div>

        {/* Desktop Links (lg aur upar) */}
        <ul className="hidden lg:flex space-x-6 xl:space-x-8 font-medium">
          {navbarLinks.map((link) => (
            <li key={link.id}>
              <Link to={link.path} className={`transition ${Colors.hover}`}>
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Login + Sign Up */}
        <div className="hidden lg:flex gap-3">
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

        {/* Mobile + Tablet Menu Button */}
        <button
          className="lg:hidden p-2 text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile + Tablet Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-4">
          {navbarLinks.map((link) => (
            <Link
              key={link.id}
              to={link.path}
              className={`block text-gray-800 ${Colors.hover}`}
              onClick={() => setIsOpen(false)}
            >
              {link.title}
            </Link>
          ))}

          {/* Login + Sign Up on mobile + tablet */}
          <div className="flex gap-3">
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
