import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";

import routes from "./routes/index.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    message: {
      success: false,
      message: "Too many requests, please try again later",
    },
  })
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Recipe Management API is running",
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server healthy",
  });
});

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;