// src/features/expenseSlice.js
import { createSlice } from "@reduxjs/toolkit";
import {
  addExpenseThunk,
  fetchExpensesThunk,
  editExpenseThunk,
  deleteExpenseThunk,
} from "./expenseThunks";

const initialState = {
  expenses: [],
  categories: [
    "Food",
    "Transportation",
    "Housing",
    "Entertainment",
    "Utilities",
    "Healthcare",
    "Other",
  ],
  filter: {
    category: "All",
    month: new Date().getMonth(),
    year: new Date().getFullYear(),
  },
  loading: false,
  error: null,
};

export const expenseSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    // ✅ New reducer to set all expenses (used on refresh / manual fetch)
    setExpenses: (state, action) => {
      state.expenses = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // ================= Fetch Expenses =================
      .addCase(fetchExpensesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExpensesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.expenses = action.payload;
      })
      .addCase(fetchExpensesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= Add Expense =================
      .addCase(addExpenseThunk.fulfilled, (state, action) => {
        state.expenses.push(action.payload);
      })

      // ================= Edit Expense =================
      .addCase(editExpenseThunk.fulfilled, (state, action) => {
        const index = state.expenses.findIndex(
          (e) => e._id === action.payload._id
        );
        if (index !== -1) {
          state.expenses[index] = action.payload;
        }
      })

      // ================= Delete Expense =================
      .addCase(deleteExpenseThunk.fulfilled, (state, action) => {
        state.expenses = state.expenses.filter((e) => e._id !== action.payload);
      });
  },
});

// Reducers
export const { setFilters, setExpenses } = expenseSlice.actions;

// ✅ Selectors
export const selectAllExpenses = (state) => state.expenses.expenses;
export const selectCategories = (state) => state.expenses.categories;
export const selectFilter = (state) => state.expenses.filter;

// ✅ Total expenses selector
export const selectTotalExpenses = (state) =>
  state.expenses.expenses.reduce((sum, exp) => sum + exp.amount, 0);

// ✅ Total expenses for the current month
export const selectTotalExpensesCurrentMonth = (state) => {
  const expenses = state.expenses.expenses;
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return expenses
    .filter((exp) => {
      const expDate = new Date(exp.date);
      return (
        expDate.getMonth() === currentMonth &&
        expDate.getFullYear() === currentYear
      );
    })
    .reduce((sum, exp) => sum + exp.amount, 0);
};

export default expenseSlice.reducer;
