import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Colors } from "../../../utils/Data";
import {
  logoutUserThunk,
  fetchCurrentUser,
  clearUser,
} from "../../../redux/slices/userSlice";

// 🔹 User Dropdown
const UserDropdown = ({ user, menuItems, onLogout }) => (
  <div
    className="absolute right-0 mt-3 w-60 sm:w-64 bg-white border border-gray-100 rounded-xl shadow-2xl p-4 z-50"
  >
    <div className="text-center pb-3 border-b border-gray-100">
      <p className="text-base font-semibold text-gray-900 truncate">{user.name}</p>
      <p className="text-xs text-gray-500 truncate">{user.email}</p>
    </div>
    <nav className="mt-3 space-y-1">
      {menuItems?.map((item, idx) =>
        item.label === "Logout" ? (
          <button
            key={idx}
            onClick={onLogout}
            className="w-full block px-3 py-2 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 text-center sm:text-left"
          >
            Logout
          </button>
        ) : (
          <a
            key={idx}
            href={item.href}
            role="menuitem"
            className={`block px-3 py-2 text-sm font-medium rounded-lg text-center sm:text-left ${
              item.color === "red" ? "text-red-600 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            {item.label}
          </a>
        )
      )}
    </nav>
  </div>
);

// 🔹 Header
const Header = ({ title, menuItems }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const reduxUser = useSelector((state) => state.user.user);
  const isLoggedOut = useSelector((state) => state.user.isLoggedOut);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  // 🔹 Fetch user if Redux empty but session exists
  useEffect(() => {
    const hasSession = localStorage.getItem("token") || localStorage.getItem("userData");
    const searchParams = new URLSearchParams(window.location.search);
    const isGoogleLogin = searchParams.get("token") || searchParams.get("user");

    if (!reduxUser && !isLoggedOut && (hasSession || isGoogleLogin)) {
      dispatch(fetchCurrentUser()).catch(() => {
        // If session invalid, clear Redux & localStorage
        dispatch(clearUser());
        localStorage.removeItem("token");
        localStorage.removeItem("userData");
      });
    }
  }, [reduxUser, isLoggedOut, dispatch]);

  // 🔹 Logout
  const handleLogout = async () => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out from your account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: Colors.primary,
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout",
    });

    if (!confirm.isConfirmed) return;

    try {
      await dispatch(logoutUserThunk()).unwrap();

      // Clear everything frontend-side
      dispatch(clearUser());
      localStorage.removeItem("token");
      localStorage.removeItem("userData");

      await Swal.fire({
        icon: "success",
        title: "Logged Out",
        text: "You have been logged out successfully!",
        confirmButtonColor: Colors.primary,
      });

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
  };

  // 🔹 Dropdown close on outside click / Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    const handleKeyDown = (e) => e.key === "Escape" && setDropdownOpen(false);

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const avatarUrl =
    reduxUser?.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      reduxUser?.name || "User"
    )}&background=${Colors.primary.replace("#", "")}&color=fff`;

  return (
    <header className="p-3 px-4 sm:p-4 sm:px-8 bg-white shadow-lg sticky top-0 z-10 flex flex-col items-center xl:flex-row xl:justify-between xl:items-center border-b border-gray-100">
      {/* Page Title */}
      <h1 className="text-center text-base font-bold text-gray-900 tracking-tight md:text-center lg:text-center xl:text-left xl:text-2xl xl:font-extrabold">
        {title}
      </h1>

      {/* Avatar + Dropdown */}
      {reduxUser && (
        <div className="relative flex justify-center mt-3 xl:mt-0 xl:justify-end" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={dropdownOpen}
            aria-label="User menu"
            className={`p-0.5 rounded-full transition-all duration-300 ring-2 ring-offset-2 hover:ring-offset-4 focus:outline-none ${
              dropdownOpen ? "ring-blue-600" : "ring-gray-300"
            }`}
          >
            <img src={avatarUrl} alt={reduxUser.name} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover" />
          </button>

          {dropdownOpen && (
            <UserDropdown user={reduxUser} menuItems={menuItems} onLogout={handleLogout} />
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
