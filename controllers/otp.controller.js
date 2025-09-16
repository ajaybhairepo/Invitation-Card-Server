const nodemailer = require("nodemailer");
const otpStore = new Map();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.sendOtp = async (email) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 60 * 1000; // 1 minute from now

  otpStore.set(email, { otp, expiresAt });

  await transporter.sendMail({
    from: `"Invitation App" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your OTP Code",
    text: `Your verification code is: ${otp}\n\nThis code will expire in 1 minute.`,
  });

  return otp;
};

exports.verifyOtp = (email, otp) => {
  const record = otpStore.get(email);
  if (!record) return false;

  const { otp: storedOtp, expiresAt } = record;

  if (Date.now() > expiresAt) {
    otpStore.delete(email); // Clean up expired OTP
    return false;
  }

  if (storedOtp !== otp) return false;

  otpStore.delete(email); // Clean up used OTP
  return true;
};

exports.otpStore = otpStore;
