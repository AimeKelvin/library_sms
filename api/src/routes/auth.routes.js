import express from "express";
import {
  register,
  login,
  getMe,
  checkSession,
  logout
} from "../controllers/auth.controller.js";

import isAuthenticated  from "../middleware/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", isAuthenticated, getMe);
router.get("/check-session", checkSession);
router.get("/logout", logout);

export default router;