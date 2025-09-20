// src/features/userSlice.js
import { createSlice } from "@reduxjs/toolkit";
import {
  fetchCurrentUserThunk,
  updatePasswordThunk,
  updateNameThunk,
  updateSalaryThunk,
  forgotPasswordThunk,
  resetPasswordWithTokenThunk, // ✅ import
} from "./userThunks";

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  message: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.message = null;
    },
    clearMessage: (state) => {
      state.message = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Fetch Current User
      .addCase(fetchCurrentUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCurrentUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(fetchCurrentUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.user = null;
        state.isAuthenticated = false;
      })

      // ✅ Update Password
      .addCase(updatePasswordThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(updatePasswordThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload;
      })
      .addCase(updatePasswordThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // ✅ Update Name
      .addCase(updateNameThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(updateNameThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = { ...state.user, ...action.payload };
        state.message = "Name updated successfully";
      })
      .addCase(updateNameThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✅ Update Salary
      .addCase(updateSalaryThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(updateSalaryThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = { ...state.user, ...action.payload };
        state.message = "Salary updated successfully";
      })
      .addCase(updateSalaryThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // ================== Forgot Password ==================
    .addCase(forgotPasswordThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
    .addCase(forgotPasswordThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(forgotPasswordThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // ================== Reset Password via Token ==================
    .addCase(resetPasswordWithTokenThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    })
    .addCase(resetPasswordWithTokenThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(resetPasswordWithTokenThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

},
});

// Actions
export const { clearUser, clearMessage, clearError } = userSlice.actions;

// Selectors
export const selectUser = (state) => state.user.user;
export const selectAuthStatus = (state) => state.user.isAuthenticated;
export const selectAuthLoading = (state) => state.user.loading;
export const selectAuthError = (state) => state.user.error;
export const selectUserMessage = (state) => state.user.message;

export default userSlice.reducer;
