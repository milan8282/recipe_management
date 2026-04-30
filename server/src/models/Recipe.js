import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Recipe title is required"],
      trim: true,
    },

    imageUrl: {
      type: String,
      trim: true,
      default: "",
    },

    ingredients: {
      type: [String],
      required: [true, "Ingredients are required"],
      validate: {
        validator: function (value) {
          return value.length > 0;
        },
        message: "At least one ingredient is required",
      },
    },

    instructions: {
      type: String,
      required: [true, "Instructions are required"],
      trim: true,
    },

    cuisineType: {
      type: String,
      required: [true, "Cuisine type is required"],
      trim: true,
    },

    cookingTime: {
      type: Number,
      required: [true, "Cooking time is required"],
      min: [1, "Cooking time must be at least 1 minute"],
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

const Recipe = mongoose.model("Recipe", recipeSchema);

export default Recipe;