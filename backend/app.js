import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

import userRoutes from "./routes/user.route.js";
import promptRoutes from "./routes/prompt.route.js";

/*
@name    /v1/user
@desc    User routes
*/
app.use("/v1/user", userRoutes);

/*
@name    /v1/prompt
@desc    Prompt routes
*/
app.use("/v1/prompt", promptRoutes);

export default app;
