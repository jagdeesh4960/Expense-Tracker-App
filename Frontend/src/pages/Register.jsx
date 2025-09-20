// src/pages/Register.jsx
import  { useState, useEffect } from "react";
import { Form, Button, Card, Alert, Spinner } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { registerUserThunk } from "../features/authThunks";
import {
  selectAuthStatus,
  selectAuthError,
  selectIsAuthenticated,
  clearError,
} from "../features/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  let Token = localStorage.getItem("token");

  

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  // Register.jsx
  // useEffect(() => {
  //   if (status === "succeeded") {
  //     navigate(`/verify-notice?email=${formData.email}`, { replace: true });
  //   }
  // }, [status, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  // const handleSubmit =async (e) => {
  //   e.preventDefault();
  //   dispatch(registerUserThunk(formData));
  //   if(isAuthenticated || Token) {
  //     navigate("/splash", { replace: true });
  //   }
  //   setTimeout(() => {
  //    toast.success("✅ Registration successful!");
  //   }, 4500);
    
  // };
  
useEffect(() => {
  if (isAuthenticated || localStorage.getItem("token")) {
    navigate("/splash", { replace: true });
    toast.success("✅ Registration successful!");
  }
}, [isAuthenticated, navigate]);



  const handleSubmit = (e) => {
  e.preventDefault();
  dispatch(registerUserThunk(formData));
};

  
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: "400px" }} className="shadow-sm p-4">
        <h3 className="text-center mb-4">Register</h3>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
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
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </Form.Group>
          <Button
            variant="success"
            type="submit"
            disabled={status === "loading"}
            className="w-100"
          >
            {status === "loading" ? <Spinner size="sm" /> : "Register"}
          </Button>
        </Form>

        <p className="mt-3 text-center">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </Card>
    </div>
  );
};

export default Register;
