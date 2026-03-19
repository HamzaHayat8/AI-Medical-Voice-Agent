import express from "express";

const router = express.Router();

import { createPrompt, getPrompt } from "../controllers/prompt.controller.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

/*
@name    /v1/prompt/create
*/
router.post("/create", authMiddleware, createPrompt);

/*
@name    /v1/prompt/getdata
*/
router.get("/getdata", authMiddleware, getPrompt);

export default router;
