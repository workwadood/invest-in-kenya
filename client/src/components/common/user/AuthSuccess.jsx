import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setUser, fetchCurrentUser } from "../../../redux/slices/userSlice"; // ✅ import fetchCurrentUser

const AuthSuccess = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const token = query.get("token");
    const role = query.get("role");

    if (token && role) {
      localStorage.setItem("accessToken", token);

      dispatch(setUser({ role })); // just role
      dispatch(fetchCurrentUser()) // fetch full user info from backend
        .unwrap()
        .catch(() => console.warn("Failed to fetch user info"));

      if (role === "admin") navigate("/admin-dashboard");
      else navigate("/user-dashboard");
    } else {
      navigate("/login");
    }
  }, [dispatch, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen text-lg">
      Authenticating, please wait...
    </div>
  );
};

export default AuthSuccess;
