import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";
import { uploadRecipeImage } from "../controllers/upload.controller.js";

const router = express.Router();

router.post("/recipe-image", protect, upload.single("image"), uploadRecipeImage);

export default router;