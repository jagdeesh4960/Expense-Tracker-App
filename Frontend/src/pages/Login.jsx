// src/pages/Login.jsx
import { useState, useEffect } from "react";
import { Form, Button, Card, Alert, Spinner } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { loginUserThunk } from "../features/authThunks";
import {
  clearError,
  selectAuthError,
  selectAuthStatus,
  selectIsAuthenticated,
} from "../features/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaGoogle } from "react-icons/fa";

const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const isAuthenticated = useSelector(selectIsAuthenticated);


    useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

useEffect(() => {
  if (isAuthenticated || localStorage.getItem("token")) {
    navigate("/splash", { replace: true });
    toast.success("✅ Login successful!");
  }
}, [isAuthenticated, navigate]);



  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   dispatch(loginUserThunk(credentials));
  //   let Token =localStorage.getItem("token");
  //   if(Token && isAuthenticated) {
  //     navigate("/splash", { replace: true });
  //     setTimeout(() => {
  //      toast.success("✅ Login successful!");
  //     }, 4500);
  //   }


      
  // };

  const handleSubmit = (e) => {
  e.preventDefault();
  dispatch(loginUserThunk(credentials));
};




  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: "400px" }} className="shadow-sm p-4">
        <h3 className="text-center mb-4">Login</h3>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </Form.Group>
             <p className=" mb-3 text-start">
            <Link to="/forgot-password">Forgot Password?</Link>
          </p>

          <Button
            variant="primary"
            type="submit"
            disabled={status === "loading"}
            className="w-100"
          >
            {status === "loading" ? <Spinner size="sm" /> : "Login"}
          </Button> 
       
        </Form>
         {/* Google button */}
                <Button
                  disabled={status === "loading"}
                  variant="light"
                  className="w-100 mt-3 d-flex align-items-center justify-content-center border shadow-sm"
                  style={{ fontWeight: "500" }}
                  onClick={() => {
                    window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
                    toast.info("Logging with Google...");
                  }}
                >
                  <FaGoogle size={20} className="me-2" />
                   Continue with Google
                </Button>
        <p className="mt-3 text-center">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </Card>
    </div>
  );
};

export default Login;
