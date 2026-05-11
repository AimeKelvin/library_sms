import db from "../config/db.js";
import bcrypt from "bcryptjs";

export const register = (req, res) => {
  const { full_name, email, password } = req.body;

  if (!full_name || !email || !password) {
    return res.status(400).json({
      message: "Provide all fields"
    });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  const sql = `
    INSERT INTO users (full_name, email, password)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [full_name, email, hashedPassword], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "Email already exists"
        });
      }

      return res.status(500).json({
        message: "Failed to register user",
        error: err
      });
    }

    return res.status(201).json({
      message: "User created successfully"
    });
  });
};

export const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Login failed",
        error: err
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const user = result[0];

    const isPasswordCorrect = bcrypt.compareSync(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }

    req.session.user = {
      user_id: user.user_id,
      full_name: user.full_name,
      email: user.email
    };

    return res.status(200).json({
      message: "Logged in successfully",
      user: req.session.user
    });
  });
};

export const getMe = (req, res) => {
  return res.status(200).json({
    user: req.session.user
  });
};

export const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        message: "Logout failed"
      });
    }

    res.clearCookie("connect.sid");

    return res.status(200).json({
      message: "Logged out successfully"
    });
  });
};

export const checkSession = (req,res )=> {
  if (req.session.user) {
    return res.status(200).json({
      loggedIn: true,
      user: req.session.user
    });
  } else {
    return res.status(200).json({
      loggedIn: false
    });
  } 
}