// src/controllers/authController.js
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { generateToken } from "../services/userServices.js";
import jwt from "jsonwebtoken";
import sendMail from "../services/mailer.js";


// ================= Register =================
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      // verified: false,
    });

    // const verificationToken = jwt.sign(
    //   { id: user._id },
    //   process.env.EMAIL_VERIFICATION_SECRET,
    //   { expiresIn: "1d" }
    // );

  //   const verificationLink = `${process.env.FRONTEND_URL}/verify-email/${verificationToken}`;
  //   await sendMail({
  //     to: email,
  //     subject: "Verify your email",
  //     text: `Click here to verify your email: ${verificationLink} (This link is valid for 24 hours)`,
  //     html: `
  //   <div style="font-family: Arial, sans-serif; background-color:#f9fafb; padding:40px 20px; color:#333;">
  //     <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:12px; box-shadow:0 4px 12px rgba(0,0,0,0.1); overflow:hidden;">
        
  //       <!-- Header -->
  //       <div style="background:linear-gradient(135deg, #6366f1, #3b82f6); padding:20px; text-align:center; color:white;">
  //         <h2 style="margin:0; font-size:24px;">Email Verification</h2>
  //       </div>

  //       <!-- Body -->
  //       <div style="padding:30px;">
  //         <p style="font-size:16px; line-height:1.6;">
  //           Hi there 👋,<br><br>
  //           Thank you for signing up! Before you get started, we just need to confirm your email address.
  //         </p>

  //         <div style="text-align:center; margin:30px 0;">
  //           <a href="${verificationLink}" 
  //              style="background:#3b82f6; color:white; text-decoration:none; padding:14px 28px; border-radius:8px; font-size:16px; font-weight:bold; display:inline-block;">
  //              Verify My Email
  //           </a>
  //         </div>

  //         <p style="font-size:14px; color:#e11d48; font-weight:bold; text-align:center; margin-bottom:25px;">
  //            Note: This verification link is valid for <strong>24 hours</strong>.
  //         </p>

  //         <p style="font-size:14px; color:#555; line-height:1.6;">
  //           If the button above doesn’t work, copy and paste the following link into your browser:<br>
  //           <a href="${verificationLink}" style="color:#3b82f6; word-break:break-all;">${verificationLink}</a>
  //         </p>

  //         <p style="font-size:14px; color:#777; margin-top:30px;">
  //           ⚠️ If you didn’t request this email, you can safely ignore it.
  //         </p>
  //       </div>

  //       <!-- Footer -->
  //       <div style="background:#f3f4f6; padding:15px; text-align:center; font-size:12px; color:#888;">
  //         © ${new Date().getFullYear()} YourApp. All rights reserved.
  //       </div>
  //     </div>
  //   </div>
  // `,
  //   });

    // res.status(201).json({
    //   message: "User registered. Please check your email to verify your account.",
    //   user: { id: user._id, email: user.email, verified: user.verified }
    // });

    const token = generateToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    const { password: pw, ...userWithoutPassword } = user.toObject();
    res.status(201).json({
     message: "User registered successfully",
     user:userWithoutPassword ,
     token
    });

  } catch (error) {
    next(error);
  }
};


// ================= Verify Email =================
// export const verifyEmail = async (req, res, next) => {
//   try {
//     const { token } = req.params;
    
//     const decoded = jwt.verify(
//       token,
//       process.env.EMAIL_VERIFICATION_SECRET 
//     );

//     const user = await User.findById(decoded.id);
//     if (!user) {
//       return res.status(400).json({ message: "Invalid or expired token" });
//     }

//     user.verified = true;
//     await user.save();

//     const authToken = generateToken(user._id);

//     res.cookie("token", authToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
//       maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
//     });

//     await sendMail({
//       to: user.email,
//       subject: "Registration Successful !",
//       text: `Hi ${user.email}, your registration was successful. Welcome to Expense Tracker! You can now enjoy all features without restrictions.`,
//       html: `
//     <div style="font-family: Arial, sans-serif; background-color:#f9fafb; padding:40px 20px; color:#333;">
//       <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:12px; box-shadow:0 4px 12px rgba(0,0,0,0.1); overflow:hidden;">

//         <!-- Header -->
//         <div style="background:linear-gradient(135deg, #10b981, #059669); padding:25px 20px; text-align:center; color:white;">
//           <h2 style="margin:0; font-size:24px;">Welcome to Expense Tracker</h2>
//         </div>

//         <!-- Body -->
//         <div style="padding:35px 30px; text-align:center;">
//           <p style="font-size:16px; line-height:1.8; margin:0 0 20px 0;">
//             Hi <strong>${user.email}</strong>,<br><br>
//             Your <span style="color:#10b981; font-weight:bold;">registration was successful</span> and your account is now active! 
//           </p>

//           <p style="font-size:15px; color:#444; line-height:1.6; margin:0 0 20px 0;">
//             You can now explore all the features of <strong>Expense Tracker</strong> and get started right away.
//           </p>

//           <p style="font-size:14px; color:#777; margin:0;">
//             We're super excited to have you onboard.
//           </p>
//         </div>

//         <!-- Footer -->
//         <div style="background:#f3f4f6; padding:18px; text-align:center; font-size:12px; color:#888;">
//           © ${new Date().getFullYear()} Expense Tracker. All rights reserved.
//         </div>
//       </div>
//     </div>
//   `,
//     });
//   res.json({ success: true, redirectUrl: "/verify-notice" });
//   } catch (error) {
//     next(error);
//   }
// };


// ================= Login =================
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user)
      return res.status(401).json({ message: "Invalid email or password" });

    // if (!user.verified)
    //   return res.status(403).json({ message: "Please verify your email before logging in." });
    if (!user.password)
      return res.status(401).json({ message: "Invalid email or password." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid email or password" });

    const token = generateToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const { password: pw, ...userWithoutPassword } = user.toObject();

    res.status(200).json({ user: userWithoutPassword, token });
  } catch (error) {
    next(error);
  }
};

// ================= Logout =================
export const logOutUser = async (req, res, next) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      expires: new Date(0),
    });

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
};




