// routes/expenseRoutes.js
import express from "express";
import auth from "../middleware/auth.js";
import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from "../controllers/expenseController.js";

const router = express.Router();


// Expense Routes
router.get("/", auth, getExpenses);
router.post("/", auth, addExpense);
router.put("/:id", auth, updateExpense);
router.delete("/:id", auth, deleteExpense);

export default router;  
