// // src/pages/VerifyNotice.jsx
// import { useEffect, useState } from "react";
// import { Button, Card, Alert, Spinner } from "react-bootstrap";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import {  useDispatch } from "react-redux";
// import { fetchCurrentUserThunk } from "../features/userThunks"; 
// import { toast } from "react-toastify";
// import Cookies from "js-cookie";

// const VerifyNotice = () => {
//   const [searchParams] = useSearchParams();
//   const email = searchParams.get("email");
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const dispatch = useDispatch();
//   const token = Cookies.get("token");
//   console.log("Token from cookies:", token);



//   const handleContinue = async () => {
//     setLoading(true);
//     setError("");
//     const res = await dispatch(fetchCurrentUserThunk());
//     try {
//       if (!res?.verified) {
//         setTimeout(() => {
//           toast.info("⚠️ Please verify your email first.");

//         }, 3000);
//       } else {
//         navigate("/splash", { replace: true });
//         setTimeout(() => {
//           navigate("/");
//           toast.success("✅ Registration successful!");
//         }, 3500);
//       }
//     } catch (err) {
//       setError("⚠️ Please verify your email first.");
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <div className="d-flex justify-content-center align-items-center vh-100">
//       <Card style={{ width: "400px" }} className="shadow-sm p-4">
//         <h3 className="text-center mb-3">Verify Your Email</h3>
//         <p className="text-center">
//           A verification link has been sent to <b>{email}</b>. <br />
//           Please check your inbox and click the link to verify your account.
//         </p>
//         {error && <Alert variant="danger" className="mt-2">{error}</Alert>}
//         <Button
//           className="w-100 mt-3"
//           variant="primary"
//           onClick={handleContinue}
//           disabled={loading}
//         >
//           {loading ? <Spinner size="sm" /> : "Continue"}
//         </Button>
//       </Card>
//     </div>
//   );
// };

// export default VerifyNotice;