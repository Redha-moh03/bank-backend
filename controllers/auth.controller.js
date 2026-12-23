const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

async function signUp(req, res) {
  try {
    const { username, password, cpr, email } = req.body;

    // Validation
    if (!username || !password || !cpr || !email) return res.status(400).json({ message: "Username, cpr,email  password are required.", });
    if (password.length < 6) return res.status(400).json({ message: "Password must be more than 6 characters", });
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) return res.status(400).json({ message: "invalid email", });
    if (typeof cpr !== "string" || !/^\d+$/.test(cpr)) {
      return res.status(400).json({ message: "cpr must be a numeric string" });
    }

    const user = await User.create({
      username,
      cpr,
      email,
      hashedPassword: await bcrypt.hash(password, 12),
    });

    const { _id, createdAt, updatedAt } = user;

    res
      .status(201)
      .json({ username: user.username, _id, createdAt, updatedAt });
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }
    if (err.code === 11000) {
      return res.status(409).json({
        message: "Username already exists",
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function signIn(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required.",
      });
    }
    const user = await User.findOne({ username: username.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.hashedPassword,
    );
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    if (user.suspended) return res.status(403).json({ message: "Your account is suspended" });

    // Construct the payload
    const payload = { username: user.username, _id: user._id, role: user.role };


    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    return res.status(200).json({
      accessToken,
      user: {
        _id: user._id,
        username: user.username,
        cpr: user.cpr,
        role: user.role
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function verifyUser(req, res) {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(200).json({
      _id: user._id,
      username: user.username,
      role: user.role
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function changePassword(req, res) {
  try {
    const { currentPassword, newPassword } = req.body;
    if (typeof currentPassword !== "string" || typeof newPassword !== "string") return res.status(400).json({ message: "Current and new password are required." });
    if (newPassword.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });

    const user = await User.findById(req.user._id);
    if (!await bcrypt.compare(currentPassword, user.hashedPassword)) return res.status(400).json({ message: "Current password is wrong" });

    user.hashedPassword = await bcrypt.hash(newPassword, 12);
    await user.save();
    res.status(200).json({ message: "Password changed" });
  } catch (err) {
    if (res.headersSent) return
    if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' })
    if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
    if (err.status) return res.status(err.status).json({ message: err.message })
    res.status(500).json({ message: 'Internal Server Error' })
  }
}

async function changeEmail(req, res) {
  try {
    const { currentPassword, email } = req.body;
    if (typeof currentPassword !== "string" || typeof email !== "string") return res.status(400).json({ message: "Current password and email are required." });
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) return res.status(400).json({ message: "invalid email" });

    const user = await User.findById(req.user._id);
    if (!await bcrypt.compare(currentPassword, user.hashedPassword)) return res.status(400).json({ message: "Current password is wrong" });

    user.email = email;
    await user.save();
    res.status(200).json({ message: "Email changed" });
  } catch (err) {
    if (res.headersSent) return
    if (err.code === 11000) return res.status(409).json({ message: 'That email is already used' })
    if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message })
    if (err.status) return res.status(err.status).json({ message: err.message })
    res.status(500).json({ message: 'Internal Server Error' })
  }
}

module.exports = {
  signUp,
  signIn,
  verifyUser,
  changeEmail,
  changePassword
};
