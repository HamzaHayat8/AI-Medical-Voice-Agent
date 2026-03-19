import express from "express";

const router = express.Router();

import {
  registerUser,
  loginUser,
  getUserProfile,
  optVerify,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

/*
@name    /v1/user/register
*/
router.post("/register", registerUser);

/*
@name    /v1/user/login
*/
router.post("/login", loginUser);

/*
@name    /v1/user/profile
*/
router.get("/profile", authMiddleware, getUserProfile);

/*
@name    /v1/user/verify
*/
router.post("/verify", optVerify);

export default router;
