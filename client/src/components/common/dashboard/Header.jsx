import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  logoutUserThunk,
  clearUser,
  fetchCurrentUser,
} from "../../../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";
import { Colors } from "../../../utils/Data";
import Swal from "sweetalert2";

// 🔹 User Dropdown Component
const UserDropdown = ({ user, menuItems, handleLogout }) => (
  <div
    role="menu"
    aria-label="User menu"
    className={`
      absolute right-0 mt-3 w-60 sm:w-64 
      bg-white border border-gray-100 rounded-xl shadow-2xl p-4 
      transition-all duration-200 ease-out z-50
      max-sm:w-[90vw] max-sm:right-2
      animate-fadeIn
    `}
  >
    {/* Dropdown Arrow */}
    <div className="absolute top-[-6px] right-4 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-white shadow-md max-sm:hidden"></div>

    {/* User Info */}
    <div className="text-center pb-3 border-b border-gray-100">
      <p className="text-base font-semibold text-gray-900 truncate">
        {user.name}
      </p>
      <p className="text-xs text-gray-500 truncate">{user.email}</p>
    </div>

    {/* Menu Items */}
    <nav className="mt-3 space-y-1">
      {menuItems?.map((item, idx) =>
        item.label === "Logout" ? (
          <button
            key={idx}
            onClick={handleLogout}
            className="w-full block px-3 py-2 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 transition duration-150 text-center sm:text-left"
          >
            Logout
          </button>
        ) : (
          <a
            key={idx}
            href={item.href}
            role="menuitem"
            className={`block px-3 py-2 text-sm font-medium rounded-lg transition duration-150 text-center sm:text-left 
              ${
                item.color === "red"
                  ? "text-red-600 hover:bg-red-50"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
          >
            {item.label}
          </a>
        )
      )}
    </nav>
  </div>
);

// 🔹 Main Header Component
const Header = ({ title, menuItems }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const reduxUser = useSelector((state) => state.user.user);
  const [user, setUserState] = useState(null);

  useEffect(() => {
    if (!reduxUser) {
      dispatch(fetchCurrentUser())
        .unwrap()
        .then((user) => setUserState(user))
        .catch(() => {
          // User logged out, no need to show error in console
          setUserState(null);
        });
    } else {
      setUserState(reduxUser);
    }
  }, [reduxUser, dispatch]);
  

  const toggleDropdown = () => setOpen((prev) => !prev);

  const handleLogout = async () => {
    const confirmLogout = await Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out from your account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: Colors.primary,
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout",
    });

    if (confirmLogout.isConfirmed) {
      try {
        await dispatch(logoutUserThunk()).unwrap();

        await Swal.fire({
          icon: "success",
          title: "Logged Out",
          text: "You have been logged out successfully!",
          confirmButtonColor: Colors.primary,
        });

        dispatch(clearUser());
        localStorage.removeItem("user"); // agar tumne user data localStorage me save kiya hai

        navigate("/login");
      } catch (err) {
        console.error("Logout error:", err);
        Swal.fire({
          icon: "error",
          title: "Logout Failed",
          text: "Something went wrong while logging out.",
          confirmButtonColor: "#ef4444",
        });
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const avatarUrl =
    user?.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || "User"
    )}&background=${Colors.primary.replace("#", "")}&color=fff`;

  return (
    <header
      className="p-3 px-4 sm:p-4 sm:px-8 bg-white shadow-lg sticky top-0 z-10 
      flex flex-col items-center xl:flex-row xl:justify-between xl:items-center
      border-b border-gray-100"
    >
      {/* Page Title */}
      <h1
        className="text-center text-base font-bold text-gray-900 tracking-tight
        md:text-center lg:text-center xl:text-left xl:text-2xl xl:font-extrabold"
      >
        {title}
      </h1>

      {/* Avatar + Dropdown */}
      {user && (
        <div
          className="relative flex justify-center mt-3 xl:mt-0 xl:justify-end"
          ref={dropdownRef}
        >
          <button
            onClick={toggleDropdown}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label="User menu"
            className={`
              p-0.5 rounded-full transition-all duration-300 
              ring-2 ring-offset-2 hover:ring-offset-4 focus:outline-none
              ${open ? "ring-blue-600" : "ring-gray-300"}
            `}
          >
            <img
              src={avatarUrl}
              alt={user.name}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover"
            />
          </button>

          {open && (
            <UserDropdown
              user={user}
              menuItems={menuItems}
              handleLogout={handleLogout}
            />
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
