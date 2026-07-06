const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");
const addUserToSheet = require("../utils/googleSheets");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save in MongoDB
    await User.create({
      username,
      email,
      password: hashedPassword,
    });

    // Save in Google Sheets
    await addUserToSheet(username, email);

    // Send welcome email
    await sendEmail(
      email,
      "Welcome to Star Wars API",
      `
      <h2>Welcome, ${username}! 🚀</h2>

      <p>Thank you for creating an account.</p>

      <p>Your account has been successfully created.</p>

      <p>May the Force be with you ⭐</p>
      `
    );

    // Notify Admin
    await sendEmail(
      process.env.ADMIN_EMAIL,
      "New User Registered",
      `
      <h2>New User Registration</h2>

      <p><b>Username:</b> ${username}</p>

      <p><b>Email:</b> ${email}</p>
      `
    );

    res.status(201).json({
      message: "User Registered Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  register,
  login,
};