// services/mailer.js
import dotenv from 'dotenv';
dotenv.config();
import nodemailer from "nodemailer";
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT? Number(process.env.EMAIL_PORT) : 465,
  secure: process.env.EMAIL_SECURE === "false" ? false : true,
  auth: {
    user: process.env.EMAIL_USER || "expenstrackerr@gmail.com",
    pass: process.env.EMAIL_PASS || "traw tudd gizb peit",
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Email transporter error:", error);
  } else {
    console.log("✅ Email transporter is ready to send messages");
  }
});

export default async function sendMail({ to, subject, text, html }) {
  return transporter.sendMail({
    from: `"${process.env.APP_NAME || "Expense Tracker" }  <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html,
  });
}
