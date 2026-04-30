import Recipe from "../models/Recipe.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { successResponse } from "../utils/apiResponse.js";

const formatIngredients = (ingredients) => {
  return Array.isArray(ingredients)
    ? ingredients
    : ingredients
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
};

export const createRecipe = asyncHandler(async (req, res) => {
  const {
    title,
    imageUrl,
    ingredients,
    instructions,
    cuisineType,
    cookingTime,
  } = req.body;

  if (!title || !ingredients || !instructions || !cuisineType || !cookingTime) {
    res.status(400);
    throw new Error("All recipe fields are required");
  }

  const recipe = await Recipe.create({
    title,
    imageUrl: imageUrl || "",
    ingredients: formatIngredients(ingredients),
    instructions,
    cuisineType,
    cookingTime,
    author: req.user._id,
  });

  return successResponse(res, 201, "Recipe created successfully", {
    recipe,
  });
});

export const getRecipes = asyncHandler(async (req, res) => {
  const { search, cuisineType, ingredient } = req.query;

  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { cuisineType: { $regex: search, $options: "i" } },
      { ingredients: { $regex: search, $options: "i" } },
    ];
  }

  if (cuisineType) {
    query.cuisineType = { $regex: cuisineType, $options: "i" };
  }

  if (ingredient) {
    query.ingredients = { $regex: ingredient, $options: "i" };
  }

  const recipes = await Recipe.find(query)
    .populate("author", "name email")
    .sort({ createdAt: -1 });

  return successResponse(res, 200, "Recipes fetched successfully", {
    recipes,
  });
});

export const getMyRecipes = asyncHandler(async (req, res) => {
  const recipes = await Recipe.find({ author: req.user._id })
    .populate("author", "name email")
    .sort({ createdAt: -1 });

  return successResponse(res, 200, "My recipes fetched successfully", {
    recipes,
  });
});

export const getLikedRecipes = asyncHandler(async (req, res) => {
  const recipes = await Recipe.find({ likes: req.user._id })
    .populate("author", "name email")
    .sort({ createdAt: -1 });

  return successResponse(res, 200, "Liked recipes fetched successfully", {
    recipes,
  });
});

export const getRecipeById = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id).populate(
    "author",
    "name email"
  );

  if (!recipe) {
    res.status(404);
    throw new Error("Recipe not found");
  }

  return successResponse(res, 200, "Recipe fetched successfully", {
    recipe,
  });
});

export const updateRecipe = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) {
    res.status(404);
    throw new Error("Recipe not found");
  }

  if (recipe.author.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You are not allowed to update this recipe");
  }

  const {
    title,
    imageUrl,
    ingredients,
    instructions,
    cuisineType,
    cookingTime,
  } = req.body;

  if (title !== undefined) recipe.title = title;
  if (imageUrl !== undefined) recipe.imageUrl = imageUrl;

  if (ingredients !== undefined) {
    recipe.ingredients = formatIngredients(ingredients);
  }

  if (instructions !== undefined) recipe.instructions = instructions;
  if (cuisineType !== undefined) recipe.cuisineType = cuisineType;
  if (cookingTime !== undefined) recipe.cookingTime = cookingTime;

  const updatedRecipe = await recipe.save();

  return successResponse(res, 200, "Recipe updated successfully", {
    recipe: updatedRecipe,
  });
});

export const toggleLikeRecipe = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) {
    res.status(404);
    throw new Error("Recipe not found");
  }

  const alreadyLiked = recipe.likes.some(
    (userId) => userId.toString() === req.user._id.toString()
  );

  if (alreadyLiked) {
    recipe.likes = recipe.likes.filter(
      (userId) => userId.toString() !== req.user._id.toString()
    );
  } else {
    recipe.likes.push(req.user._id);
  }

  await recipe.save();

  return successResponse(
    res,
    200,
    alreadyLiked ? "Recipe unliked successfully" : "Recipe liked successfully",
    {
      liked: !alreadyLiked,
      likesCount: recipe.likes.length,
      recipe,
    }
  );
});

export const deleteRecipe = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) {
    res.status(404);
    throw new Error("Recipe not found");
  }

  if (recipe.author.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You are not allowed to delete this recipe");
  }

  await recipe.deleteOne();

  return successResponse(res, 200, "Recipe deleted successfully");
});