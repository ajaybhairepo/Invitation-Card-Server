const bcrypt = require("bcrypt");
const { Op } = require("sequelize");
const { User } = require("../models");
const { sendOtp, verifyOtp } = require("./otp.controller");

exports.register = async (req, res) => {
  const { username, email, password, otp, step } = req.body;

  try {
    if (step === "request") {
      await sendOtp(email);
      return res.json({ message: "OTP sent to email" });
    }

    if (step === "verify") {
      const isValid = verifyOtp(email, otp);
      if (!isValid) return res.status(400).json({ error: "Invalid OTP" });

      // 🔍 Check if username or email already exists
      const existingUser = await User.findOne({
        where: {
          [Op.or]: [{ username }, { email }],
        },
      });

      if (existingUser) {
        return res.status(409).json({
          error: "Username or email already in use",
        });
      }

      const hashed = await bcrypt.hash(password, 10);
      const user = await User.create({ username, email, password: hashed });
      req.session.userId = user.id;

      return res.status(201).json({
        message: "User registered",
        user: { id: user.id, username, email },
        token: req.sessionID,
      });
    }

    return res.status(400).json({ error: "Invalid registration step" });
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError") {
      return res
        .status(409)
        .json({ error: "Username or email already exists" });
    }
    console.error(err);
    res.status(500).json({ error: "Registration failed" });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ where: { username } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    req.session.userId = user.id;

    res.json({
      message: "Login successful",
      user: { id: user.id, username, email: user.email },
      token: req.sessionID,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.json({ message: "Logged out" }));
};
