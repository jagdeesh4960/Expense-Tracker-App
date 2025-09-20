// routes/userRoutes.js
import express from "express";
import auth from "../middleware/auth.js";
import {
  getCurrentUser,
  updatePassword,
  updateName,
  updateSalary,
  forgotPassword,
  resetPasswordWithToken
} from "../controllers/userController.js";

const router = express.Router();

router.get("/me", auth, getCurrentUser);

router.put("/update-password", auth, updatePassword);

router.put("/update-name",auth,updateName);

router.put("/update-salary", auth, updateSalary);

router.post("/forgot-password", forgotPassword); 

router.post("/reset-password/:token", resetPasswordWithToken);

export default router;
