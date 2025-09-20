import { useEffect, useState } from "react";
import { Form, Button, Card, Alert, Spinner } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { forgotPasswordThunk } from "../features/userThunks";
import {
  selectUserMessage,
  selectAuthError,
  selectAuthLoading,
  clearMessage,
  clearError,
} from "../features/userSlice";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [cooldown, setCooldown] = useState(0); // ⏳ countdown state
  const dispatch = useDispatch();
  const message = useSelector(selectUserMessage);
  const error = useSelector(selectAuthError);
  const status = useSelector(selectAuthLoading);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(forgotPasswordThunk({ email })).then((action) => {
      if (!action.error) {
        setCooldown(30); // start cooldown after successful request
      }
    });
  };

  // auto-clear success/error messages after 3s
  useEffect(() => {
    if (message || error) {
      const timer = setTimeout(() => {
        if (message) dispatch(clearMessage());
        if (error) dispatch(clearError());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message, error, dispatch]);

  // ⏳ countdown effect
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [cooldown]);

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: "400px" }} className="shadow-sm p-4">
        <h3 className="text-center mb-4">Forgot Password</h3>
        {message && (
          <Alert variant="success" dismissible>
            {message}
          </Alert>
        )}
        {error && (
          <Alert variant="danger" dismissible>
            {error}
          </Alert>
        )}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              required
            />
          </Form.Group>
          <Button
            type="submit"
            className="w-100"
            disabled={status || cooldown > 0}
          >
            {status ? (
              <Spinner size="sm" />
            ) : cooldown > 0 ? (
              `If not received email try again after ${cooldown}s`
            ) : (
              "Send Reset Link"
            )}
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default ForgotPassword;
