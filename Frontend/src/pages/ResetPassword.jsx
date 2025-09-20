import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Form, Button, Card, Alert, Spinner } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { resetPasswordWithTokenThunk } from "../features/userThunks";
import { selectUserMessage, selectAuthError, selectAuthLoading } from "../features/userSlice";

const ResetPassword = () => {
  const { token } = useParams();
  const [newPassword, setNewPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const message = useSelector(selectUserMessage);
  const error = useSelector(selectAuthError);
  const status = useSelector(selectAuthLoading);
   console.log(status);
   
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(resetPasswordWithTokenThunk({ token, newPassword })).then((action) => {
      if (!action.error) {
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    });
  };
  

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: "400px" }} className="shadow-sm p-4">
        <h3 className="text-center mb-4">Reset Password</h3>
        {message && <Alert variant="success">{message}</Alert>}
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>New Password</Form.Label>
            <Form.Control
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter your new password"
              required
            />
          </Form.Group>
          <Button type="submit" className="w-100 d-flex justify-content-center  align-items-center" disabled={status }>
            {status  ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Processing...
              </>
            ) : (
              "Reset Password"
            )}
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default ResetPassword;



