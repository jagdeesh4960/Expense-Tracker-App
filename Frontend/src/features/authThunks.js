// src/features/authThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../utils/api";
import { toast } from "react-toastify";

// 🔹 Register thunk
export const registerUserThunk = createAsyncThunk(
  "auth/registerUser",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const res = await API.post("/auth/register", { name, email, password });
      return res.data; 
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || err.message || "Registration failed"
      );
    }
  }
);

// 🔹 Login thunk
export const loginUserThunk = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await API.post("/auth/login", { email, password });
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || err.message || "Login failed"
      );
    }
  }
);

// 🔹 Logout thunk
export const logoutUserThunk = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      await API.post("/auth/logout"); // backend clears cookie
      localStorage.removeItem("token"); // frontend clears token
      toast.info("👋 Logged out successfully!");
      return true;
    } catch (err) {
      toast.error("❌ Logout failed");
      return rejectWithValue(
        err.response?.data?.message || err.message || "Logout failed"
      );
    }
  }
);

//  🔹 Verify Email thunk (if needed in future)
// export const verifyEmailThunk = createAsyncThunk(
//   "auth/verifyEmail",
//   async (token, { rejectWithValue }) => { // token from URL     
//     try {
//       const res = await API.get(`/auth/verify-email/${token}`);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(   
//         err.response?.data?.message || err.message || "Email verification failed"
//       );
//     }
//   }
// );    
