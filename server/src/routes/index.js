import express from "express";
import authRoutes from "./auth.routes.js";
import recipeRoutes from "./recipe.routes.js";
import uploadRoutes from "./upload.routes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/recipes", recipeRoutes);
router.use("/upload", uploadRoutes);

export default router;