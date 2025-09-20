// // src/pages/VerifyEmail.jsx
// import React, { useEffect } from "react";
// import { useParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { verifyEmailThunk } from "../features/authThunks";
// import { selectAuthStatus, selectAuthError } from "../features/authSlice";

// const VerifyEmail = () => {
//   const { token } = useParams();
//   const dispatch = useDispatch();
//   const status = useSelector(selectAuthStatus);
//   const error = useSelector(selectAuthError);

//   useEffect(() => {
//     if (token) {
//       dispatch(verifyEmailThunk(token));
//     }
//   }, [token, dispatch]);

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       {status === "loading" && <h2>Verifying your email...</h2>}
//       {status === "succeeded" && <h2>Email Verified Successfully ✅</h2>}
//       {status === "failed" && (
//         <h2>{error || "Verification failed. Please try again."}</h2>
//       )}
//     </div>
//   );
// };

// export default VerifyEmail;
