import { useEffect, useState } from "react";
import { ArrowLeft, ChefHat } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import { deleteRecipeApi, getRecipeByIdApi } from "../api/recipeApi";
import RecipeDetailCard from "../components/recipes/RecipeDetailCard";
import Loader from "../components/common/Loader";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const fetchRecipe = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getRecipeByIdApi(id);
      setRecipe(response.data.recipe);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Unable to load recipe. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRecipe = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmDelete) return;

    try {
      setDeleting(true);
      await deleteRecipeApi(id);
      navigate("/recipes");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Unable to delete recipe. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  useEffect(() => {
    fetchRecipe();
  }, [id]);

  const isOwner =
    isAuthenticated &&
    user?._id &&
    recipe?.author?._id &&
    user._id.toString() === recipe.author._id.toString();

  if (loading) {
    return <Loader />;
  }

  if (error && !recipe) {
    return (
      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-red-100 bg-red-50 p-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-gray-950">
            Recipe not available
          </h1>
          <p className="mt-4 font-medium text-red-600">{error}</p>

          <Link to="/recipes" className="mt-6 inline-block">
            <Button>Back to Recipes</Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden px-6 py-16">
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
      <div className="absolute bottom-20 left-0 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <Link
          to="/recipes"
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition-colors hover:text-orange-700"
        >
          <ArrowLeft size={18} />
          Back to recipes
        </Link>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4 text-sm font-semibold text-red-600">
            {error}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
            <ChefHat size={16} />
            Premium recipe detail
          </div>

          <h1 className="max-w-5xl font-serif text-5xl font-bold leading-tight text-gray-950 md:text-7xl">
            {recipe.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-600">
            A beautifully organized recipe with ingredients, cooking time,
            cuisine details, and guided instructions.
          </p>
        </motion.div>

        <RecipeDetailCard
          recipe={recipe}
          isOwner={isOwner}
          deleting={deleting}
          onDelete={handleDeleteRecipe}
        />
      </div>
    </section>
  );
}