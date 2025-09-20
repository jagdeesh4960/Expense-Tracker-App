// src/features/expenseThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../utils/api";
import { toast } from "react-toastify";

// ======================= Add Expense =======================
export const addExpenseThunk = createAsyncThunk(
  "expenses/addExpenseThunk",
  async (expenseData, { rejectWithValue }) => {
    try {
      const res = await API.post("/expenses", expenseData);
      toast.success("✅ Expense added successfully!");
      return res.data;
    } catch (err) {
      toast.error("❌ Failed to add expense");
      return rejectWithValue(err.response?.data?.message || "Add expense failed");
    }
  }
);

// ======================= Fetch All Expenses =======================
export const fetchExpensesThunk = createAsyncThunk(
  "expenses/fetchExpensesThunk",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/expenses");
      return res.data; // usually no success toast for fetch
    } catch (err) {
      toast.error("❌ Failed to fetch expenses");
      return rejectWithValue(err.response?.data?.message || "Fetch expenses failed");
    }
  }
);

// ======================= Edit Expense =======================
export const editExpenseThunk = createAsyncThunk(
  "expenses/editExpenseThunk",
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const res = await API.put(`/expenses/${id}`, updates);
      toast.success("✏️ Expense updated successfully!");
      return res.data;
    } catch (err) {
      toast.error("❌ Failed to update expense");
      return rejectWithValue(err.response?.data?.message || "Edit expense failed");
    }
  }
);

// ======================= Delete Expense =======================
export const deleteExpenseThunk = createAsyncThunk(
  "expenses/deleteExpenseThunk",
  async (id, { rejectWithValue }) => {
    try {
      await API.delete(`/expenses/${id}`);
      toast.success("🗑️ Expense deleted successfully!");
      return id;
    } catch (err) {
      toast.error("❌ Failed to delete expense");
      return rejectWithValue(err.response?.data?.message || "Delete expense failed");
    }
  }
);
