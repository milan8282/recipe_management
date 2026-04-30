import { useEffect, useState } from "react";
import { BookOpen, Plus, SearchX } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { getMyRecipesApi } from "../api/recipeApi";
import RecipeCard from "../components/recipes/RecipeCard";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

export default function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMyRecipes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyRecipesApi();
      setRecipes(response.data.recipes || []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Unable to load your recipes. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyRecipes();
  }, []);

  return (
    <section className="relative overflow-hidden px-6 py-16">
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
              <BookOpen size={16} />
              Your personal collection
            </div>

            <h1 className="font-serif text-5xl font-bold leading-tight text-gray-950 md:text-6xl">
              My Recipes
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
              Manage all recipes created by you in one elegant place.
            </p>
          </div>

          <Link to="/recipes/create">
            <Button className="inline-flex items-center gap-2">
              <Plus size={18} />
              Create Recipe
            </Button>
          </Link>
        </motion.div>

        {loading && <Loader />}

        {!loading && error && (
          <div className="rounded-[2rem] border border-red-100 bg-red-50 p-8 text-center">
            <p className="font-semibold text-red-600">{error}</p>
          </div>
        )}

        {!loading && !error && recipes.length === 0 && (
          <div className="flex min-h-[360px] flex-col items-center justify-center rounded-[2rem] border border-orange-100 bg-white p-10 text-center shadow-sm">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-orange-500">
              <SearchX size={30} />
            </div>

            <h3 className="font-serif text-3xl font-bold text-gray-950">
              You have not created any recipes yet
            </h3>

            <p className="mt-3 max-w-md text-gray-500">
              Create your first recipe and it will appear here.
            </p>

            <Link to="/recipes/create" className="mt-6">
              <Button>Create Recipe</Button>
            </Link>
          </div>
        )}

        {!loading && !error && recipes.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {recipes.map((recipe, index) => (
              <RecipeCard key={recipe._id} recipe={recipe} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}