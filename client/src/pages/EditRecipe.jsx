import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ChefHat, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import RecipeForm from "../components/recipes/RecipeForm";
import { getRecipeByIdApi, updateRecipeApi } from "../api/recipeApi";
import Loader from "../components/common/Loader";

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState("");

  const fetchRecipe = async () => {
    try {
      setPageLoading(true);
      setApiError("");

      const response = await getRecipeByIdApi(id);
      setRecipe(response.data.recipe);
    } catch (err) {
      setApiError(
        err?.response?.data?.message ||
          "Unable to load recipe. Please try again."
      );
    } finally {
      setPageLoading(false);
    }
  };

  const handleUpdateRecipe = async (formData) => {
    try {
      setSaving(true);
      setApiError("");

      const response = await updateRecipeApi(id, formData);

      navigate(`/recipes/${response.data.recipe._id}`);
    } catch (err) {
      setApiError(
        err?.response?.data?.message ||
          "Unable to update recipe. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchRecipe();
  }, [id]);

  if (pageLoading) {
    return <Loader />;
  }

  return (
    <section className="relative overflow-hidden px-6 py-16">
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
      <div className="absolute bottom-20 left-0 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-10 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
            <Sparkles size={16} />
            Refine your saved recipe
          </div>

          <h1 className="font-serif text-5xl font-bold leading-tight text-gray-950 md:text-6xl">
            Edit Recipe
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Update your ingredients, cooking time, cuisine type, or instructions
            while keeping the experience clean and polished.
          </p>
        </motion.div>

        {apiError && (
          <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4 text-sm font-semibold text-red-600">
            {apiError}
          </div>
        )}

        {recipe && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <RecipeForm
              initialValues={recipe}
              onSubmit={handleUpdateRecipe}
              loading={saving}
              submitLabel="Update Recipe"
            />
          </motion.div>
        )}

        <div className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-gray-500">
          <ChefHat size={16} className="text-orange-500" />
          Changes will update this recipe instantly.
        </div>
      </div>
    </section>
  );
}