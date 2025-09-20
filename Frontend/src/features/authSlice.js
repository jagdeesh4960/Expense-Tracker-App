import { createSlice } from "@reduxjs/toolkit";
import {
  loginUserThunk,
  registerUserThunk,
  logoutUserThunk,
  // verifyEmailThunk,
} from "./authThunks";
import { fetchCurrentUserThunk } from "./userThunks";
import Cookies from "js-cookie";
const token = localStorage.getItem("token");

const initialState = {
  user: null,
  token: token || null,
  isAuthenticated: !!token,
  status: "idle", // idle | loading | succeeded | failed
  error: null,
  message: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    resetAuthState: (state) => {
      state.status = "idle";
      state.error = null;
      state.message = null;
    },
    setAuthFromToken: (state, action) => {
      state.token = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem("token", action.payload);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🔹 Login
      .addCase(loginUserThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUserThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
        state.message = action.payload.message;
      })
      .addCase(loginUserThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Login failed";
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        localStorage.removeItem("token");
      })

      // 🔹 Register
      .addCase(registerUserThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerUserThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.message = action.payload.message;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
        state.user = action.payload.user;
      })
      .addCase(registerUserThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Registration failed";
        state.user = null;
      })

      // 🔹 Logout
      .addCase(logoutUserThunk.fulfilled, (state) => {
        state.status = "idle";
        state.error = null;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        localStorage.removeItem("token");
      })
      // 🔹 Restore user
      .addCase(fetchCurrentUserThunk.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(fetchCurrentUserThunk.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.token = null;
        localStorage.removeItem("token");
      })

      // 🔹 Verify Email
      // .addCase(verifyEmailThunk.pending, (state) => {
      //   state.status = "loading";
      //   state.error = null;
      // })
      // .addCase(verifyEmailThunk.fulfilled, (state, action) => {
      //   state.status = "succeeded";
      //   state.error = null;
      //   state.message = action.payload.message;
      //   state.user = action.payload.user;
      //   // ✅ Auto-login after verification
      //   if (action.payload.token) {
      //     Cookies.set("token", action.payload.token, { expires: 7, secure: true, sameSite: "strict" });
      //     state.token = action.payload.token;
      //     state.isAuthenticated = true;
      //     localStorage.setItem("token", action.payload.token);
      //   } else {
      //     // fallback: mark authenticated anyway since cookie set ho gaya hai
      //     state.isAuthenticated = true;
      //   }
      // })
      // .addCase(verifyEmailThunk.rejected, (state, action) => {
      //   state.status = "failed";
      //   state.error = action.payload || "Email verification failed";
      // })

  },
});

export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectCurrentUser = (state) => state.auth.user;
export const selectAuthMessage = (state) => state.auth.message;
export const selectAuthToken = (state) => state.auth.token;

export const { resetAuthState, setAuthFromToken ,clearError } = authSlice.actions;

export default authSlice.reducer;
