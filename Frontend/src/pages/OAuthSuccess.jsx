import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setAuthFromToken } from "../features/authSlice";

const OAuthSuccess = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let token = params.get("token");

    if (token) {
      // store fresh token if available
      localStorage.setItem("token", token);
      dispatch(setAuthFromToken(token));
      navigate("/splash", { replace: true });
      setTimeout(() => {
            toast.success("✅ LoggedIn with google successful!");
      }   , 4500);  
    } else {
      // fallback if no token found
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        dispatch(setAuthFromToken(storedToken));
        navigate("/splash", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }
    }
  }, [dispatch, navigate]);

  return <p>Loading...</p>;
};

export default OAuthSuccess;
