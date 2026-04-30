import { useEffect, useState } from "react";
import { Heart, SearchX } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { getLikedRecipesApi } from "../api/recipeApi";
import RecipeCard from "../components/recipes/RecipeCard";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

export default function LikedRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLikedRecipes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getLikedRecipesApi();
      setRecipes(response.data.recipes || []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Unable to load liked recipes. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLikeChange = (recipeId, liked) => {
    if (!liked) {
      setRecipes((prev) => prev.filter((recipe) => recipe._id !== recipeId));
    }
  };

  useEffect(() => {
    fetchLikedRecipes();
  }, []);

  return (
    <section className="relative overflow-hidden px-6 py-16">
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-red-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 shadow-sm">
            <Heart size={16} className="fill-red-500" />
            Saved favorites
          </div>

          <h1 className="font-serif text-5xl font-bold leading-tight text-gray-950 md:text-6xl">
            Liked Recipes
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            All recipes you liked are saved here for quick access.
          </p>
        </motion.div>

        {loading && <Loader />}

        {!loading && error && (
          <div className="rounded-[2rem] border border-red-100 bg-red-50 p-8 text-center">
            <p className="font-semibold text-red-600">{error}</p>
          </div>
        )}

        {!loading && !error && recipes.length === 0 && (
          <div className="flex min-h-[360px] flex-col items-center justify-center rounded-[2rem] border border-orange-100 bg-white p-10 text-center shadow-sm">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-red-50 text-red-500">
              <SearchX size={30} />
            </div>

            <h3 className="font-serif text-3xl font-bold text-gray-950">
              No liked recipes yet
            </h3>

            <p className="mt-3 max-w-md text-gray-500">
              Explore recipes and tap the heart icon to save your favorites.
            </p>

            <Link to="/recipes" className="mt-6">
              <Button>Explore Recipes</Button>
            </Link>
          </div>
        )}

        {!loading && !error && recipes.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {recipes.map((recipe, index) => (
              <RecipeCard
                key={recipe._id}
                recipe={recipe}
                index={index}
                onLikeChange={handleLikeChange}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}