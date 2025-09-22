import { Link } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { navbarLinks, Colors } from "../../utils/Data";
import logo from "../../assets/logo/LOGO.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-2 py-3">
        
        {/* Logo */}
        <div className="flex items-center ">
          <Link to="/" className="flex items-center space-x-2">
            <img
              src={logo}
              alt="Kenya Logo"
              className="h-16 lg:h-18 w-auto"
            />
          </Link>
        </div>

        {/* Desktop Links (sirf lg aur upar) */}
        <ul className="hidden lg:flex space-x-6 xl:space-x-8 font-medium">
          {navbarLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.path}
                className={`transition ${Colors.hover}`}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Search (sirf lg aur upar) */}
        <div className="relative hidden lg:block">
          <input
            type="text"
            placeholder="Search"
            className={`pl-8 pr-3 py-1 border border-gray-300 rounded-md focus:ring-1 ${Colors.ring}
            w-40 xl:w-56`}
          />
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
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

          {/* Search on mobile + tablet */}
          <div className="relative mt-4">
            <input
              type="text"
              placeholder="Search"
              className={`pl-8 pr-3 py-1 w-full border border-gray-300 rounded-md focus:ring-1 ${Colors.ring}`}
            />
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
