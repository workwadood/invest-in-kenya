import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slices/userSlice";


const GoogleCallbackHandler = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");
    const userString = params.get("user");
    const role = params.get("role");

    if (token && userString) {
      const user = JSON.parse(userString);

      // ✅ Update Redux
      dispatch(setUser(user));

      s;
      // ✅ Save in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userData", JSON.stringify(user));

      // ✅ Redirect to dashboard, remove query params
      navigate(role === "admin" ? "/admin-dashboard" : "/user-dashboard", {
        replace: true,
      });
    } else {
      navigate("/login", { replace: true });
    }
  }, [location, navigate, dispatch]);

  return null;
};

export default GoogleCallbackHandler;
