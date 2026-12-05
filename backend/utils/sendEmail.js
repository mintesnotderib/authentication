import nodemailer from "nodemailer";

// 1. Create a connection to Gmail
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: process.env.EMAIL_SECURE === "true",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// 2. Function to send an email
const sendEmail = async ({ to, subject, html }) => {
  const info = await transporter.sendMail({
    from: `"My Auth App" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html
  });

  console.log("Email sent:", info.messageId);

  return info;
};

export default sendEmail;