import React, { useState, useEffect, useRef } from "react";

// Colors
const Colors = {
  primary: "#10B981", // Emerald 500
  dark: "#1F2937", // Dark Gray
  blue: "#3B82F6", // Blue 500
};

// Dropdown Component
const UserDropdown = ({ user, menuItems }) => (
  <div
    className="
      absolute right-0 mt-3 w-60 
      bg-white border border-gray-100 rounded-xl shadow-2xl p-4 
      transition-all z-50
      sm:w-64
      max-sm:w-[90vw] max-sm:right-2
    "
  >
    {/* Arrow */}
    <div className="absolute top-[-6px] right-4 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-white shadow-md max-sm:hidden"></div>

    <div className="text-center pb-3 border-b border-gray-100">
      <p className="text-base font-semibold text-gray-900 truncate">
        {user.name}
      </p>
      <p className="text-xs text-gray-500 truncate">{user.email}</p>
    </div>

    <nav className="mt-3 space-y-1">
      {menuItems?.map((item, idx) => (
        <a
          key={idx}
          href={item.href}
          className={`block px-3 py-2 text-sm font-medium rounded-lg transition duration-150 text-center sm:text-left 
            ${item.color === "red" 
              ? "text-red-600 hover:bg-red-50" 
              : "text-gray-700 hover:bg-gray-50"}`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  </div>
);

const Header = ({ title, user, menuItems }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setOpen(!open);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const avatarUrl =
    user?.avatar ||
    "https://ui-avatars.com/api/?name=" +
      (user?.name || "User") +
      "&background=random&color=fff";

  return (
    <header
      className="
        p-3 px-4 sm:p-4 sm:px-8 
        bg-white shadow-lg sticky top-0 z-10 
        flex flex-col items-center 
        xl:flex-row xl:justify-between xl:items-center
        border-b border-gray-100
      "
    >
      {/* Page Title */}
      <h1
        className="
          text-center text-base font-bold text-gray-900 tracking-tight
          md:text-center lg:text-center
          xl:text-left xl:text-2xl xl:font-extrabold
        "
      >
        {title}
      </h1>

      {/* Avatar */}
      {user && (
        <div
          className="relative flex justify-center mt-3 xl:mt-0 xl:justify-end"
          ref={dropdownRef}
        >
          <button
            onClick={toggleDropdown}
            className={`
              p-0.5 rounded-full transition-all duration-300 
              ring-2 ring-offset-2 hover:ring-offset-4
              ${open ? "ring-blue-600" : "ring-gray-300"}
            `}
          >
            <img
              src={avatarUrl}
              alt={user.name}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover"
            />
          </button>

          {open && <UserDropdown user={user} menuItems={menuItems} />}
        </div>
      )}
    </header>
  );
};

export default Header;
