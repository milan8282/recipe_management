import express from "express";
import {
  createRecipe,
  getRecipes,
  getMyRecipes,
  getLikedRecipes,
  getRecipeById,
  updateRecipe,
  toggleLikeRecipe,
  deleteRecipe,
} from "../controllers/recipe.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getRecipes);

router.get("/my", protect, getMyRecipes);
router.get("/liked", protect, getLikedRecipes);

router.get("/:id", getRecipeById);

router.post("/", protect, createRecipe);
router.put("/:id", protect, updateRecipe);
router.patch("/:id/like", protect, toggleLikeRecipe);
router.delete("/:id", protect, deleteRecipe);

export default router;