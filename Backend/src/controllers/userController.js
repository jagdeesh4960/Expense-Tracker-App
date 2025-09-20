// controllers/userController.js
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import sendMail from "../services/mailer.js";


export const getCurrentUser = (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authorized" });
  }
  res.json(req.user);
};



export const updatePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.password) {
      user.password = await bcrypt.hash(newPassword, 10);
      await user.save();
      return res.json({ message: "Password set successfully" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid old password" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};


export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "please enter your registered valid email address" });

    const resetToken = crypto.randomBytes(20).toString("hex");
    user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");

    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;
    await user.save();

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    const message = {
      to: user.email,
      subject: "Password Reset Request - Expense Tracker",
      text: `You requested a password reset. Use this link within 10 minutes: ${resetUrl}`,
      html: `
        <div style="max-width: 600px; margin: auto; font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
          <div style="background: #4f46e5; padding: 20px; text-align: center; color: #fff; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">Expense Tracker</h1>
          </div>
          <div style="padding: 20px; background: #fff; border: 1px solid #ddd; border-top: none; border-radius: 0 0 8px 8px;">
            <p>Hello <strong>${user.name || "User"}</strong>,</p>
            <p>You requested to reset your password. Click the button below to continue:</p>
            <p style="text-align: center;">
              <a href="${resetUrl}" 
                 style="display: inline-block; padding: 12px 20px; margin: 10px 0; background: #4f46e5; color: #fff; text-decoration: none; border-radius: 5px; font-weight: bold;">
                Reset Password
              </a>
            </p>
            <p>This link will expire in <strong>10 minutes</strong>. If you didn’t request this, you can safely ignore this email.</p>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
            <p style="font-size: 12px; color: #777;">© ${new Date().getFullYear()} Expense Tracker. All rights reserved.</p>
          </div>
        </div>
      `,  
    };

    await sendMail(message);
    res.json({ message: "Password reset email sent" });
  } catch (err) {
    console.error("Forgot password error:", err.message);
    res.status(500).send("Server Error");
  }
};


// --- RESET PASSWORD WITH TOKEN ---
export const resetPasswordWithToken = async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  try {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });
    if (!user) return res.status(400).json({ message: "Invalid or expired token" });
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    res.json({ message: "Password reset successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }};


// @desc Update user name
export const updateName = async (req, res) => {
  const { name } = req.body;
  
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = name;
    await user.save();

    const { password, ...userWithoutPassword } = user.toObject();

    res.json({
      message: "Name updated successfully",
      user: userWithoutPassword,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};


export const updateSalary = async (req, res) => {
  try {
    const { salary } = req.body;

    if (salary === undefined || salary === null) {
      return res.status(400).json({ message: "Salary is required" });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { salary },
      { new: true }
    ).select("-password");
    
    res.json(user); 
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }}