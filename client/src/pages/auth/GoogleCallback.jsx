import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginWithToken } from "../../redux/slices/userSlice"; // custom thunk

const GoogleCallback = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      // Save token in Redux / localStorage
      dispatch(loginWithToken(token));
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  }, [dispatch, navigate]);

  return <p>Loading...</p>;
};

export default GoogleCallback;
