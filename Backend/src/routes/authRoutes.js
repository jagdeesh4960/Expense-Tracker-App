// src/routes/authRoutes.js
import express from "express";
// import passport from "passport";
import passport from "../services/passport.js";
import {
  registerUser,
  loginUser,
  logOutUser,
  // verifyEmail,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logOutUser);
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get(
  "/google/callback",
  
  passport.authenticate("google", {

    failureRedirect: "/login", 
    session: false,
  }),
  (req, res) => {
    const token = req.user.token; 
    res.redirect(`${process.env.FRONTEND_URL}/oauth-success?token=${token}`);
  }
);
// router.get("/verify-email/:token", verifyEmail);




export default router;
