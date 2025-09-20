// src/features/userThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../utils/api";
import { toast } from "react-toastify";

// ================== Fetch Current User ==================
export const fetchCurrentUserThunk = createAsyncThunk(
  "user/fetchCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/user/me");
      return res.data;
      
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch user");
    }
  }
);

// ================== Update Password ==================
export const updatePasswordThunk = createAsyncThunk(
  "user/updatePassword",
  async ({ currentPassword, newPassword }, { rejectWithValue }) => {
    try {
      const res = await API.put("/user/update-password", {
        oldPassword: currentPassword,
        newPassword,
      });
      toast.success("🔑 Password updated successfully!");
      return res.data.message;
    } catch (err) {
      toast.error("❌ Update password failed");
      return rejectWithValue(err.response?.data?.message || "Update password failed");
    }
  }
);

// ================== Update Name ==================
export const updateNameThunk = createAsyncThunk(
  "user/updateName",
  async ({ name }, { rejectWithValue }) => {
    try {
      const res = await API.put("/user/update-name", { name });
      toast.success("👤 Name updated successfully!");
      return res.data; // updated user object
    } catch (err) {
      toast.error("❌ Update name failed");
      return rejectWithValue(err.response?.data?.message || "Update name failed");
    }
  }
);

// ================== Update Salary ==================
export const updateSalaryThunk = createAsyncThunk(
  "user/updateSalary",
  async ({ salary }, { rejectWithValue }) => {
    try {
      const res = await API.put("/user/update-salary", { salary });
      toast.success("💰 Salary updated successfully!");
      return res.data; // updated user object
    } catch (err) {
      toast.error("❌ Update salary failed");
      return rejectWithValue(err.response?.data?.message || "Update salary failed");
    }
  }
);



// ================== Forgot Password (send email) ==================
export const forgotPasswordThunk = createAsyncThunk(
  "user/forgotPassword",
  async ({ email }, { rejectWithValue }) => {
    try {
      const res = await API.post("/user/forgot-password", { email });
      toast.success("📩 Password reset email sent!");
      return res.data.message;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to send reset email");
    }
  }
);

// ================== Reset Password via Token ==================
export const resetPasswordWithTokenThunk = createAsyncThunk(
  "user/resetPasswordWithToken",
  async ({ token, newPassword }, { rejectWithValue }) => {
    try {
      const res = await API.post(`/user/reset-password/${token}`, { newPassword });
      toast.success("🔑 Password reset successfully!");
      return res.data.message;
    } catch (err) {
      toast.error("❌ Password reset failed");
      return rejectWithValue(err.response?.data?.message || "Password reset failed");
    }
  }
);

