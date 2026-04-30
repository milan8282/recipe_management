import {
  Clock,
  Edit,
  Globe2,
  Heart,
  ListChecks,
  Trash2,
  User,
  Utensils,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { toggleLikeRecipeApi } from "../../api/recipeApi";

const fallbackImage =
  "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1400&q=80";

function getRecipeImage(recipe) {
  return recipe?.imageUrl || fallbackImage;
}

export default function RecipeDetailCard({
  recipe,
  isOwner = false,
  onDelete,
  deleting = false,
}) {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const image = getRecipeImage(recipe);

  const [likesCount, setLikesCount] = useState(recipe.likes?.length || 0);
  const [liked, setLiked] = useState(
    user?._id
      ? recipe.likes?.some((id) => id.toString() === user._id.toString())
      : false
  );
  const [likeLoading, setLikeLoading] = useState(false);

  const steps = recipe.instructions
    ?.split(".")
    .map((item) => item.trim())
    .filter(Boolean);

  const handleLike = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      setLikeLoading(true);
      const response = await toggleLikeRecipeApi(recipe._id);
      setLiked(response.data.liked);
      setLikesCount(response.data.likesCount);
    } finally {
      setLikeLoading(false);
    }
  };

  return (
    <article>
      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="overflow-hidden rounded-[2rem] border border-orange-100 bg-white p-3 shadow-2xl shadow-orange-100/70"
        >
          <img
            src={image}
            alt={recipe.title}
            className="h-[300px] w-full rounded-[1.5rem] object-cover md:h-[390px]"
            onError={(e) => {
              e.currentTarget.src = fallbackImage;
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="rounded-[2rem] border border-orange-100 bg-white p-6 shadow-xl shadow-orange-100/60 md:p-8"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-orange-600">
            <Utensils size={16} />
            {recipe.cuisineType}
          </span>

          <h2 className="mt-5 font-serif text-4xl font-bold leading-tight text-gray-950 md:text-6xl">
            {recipe.title}
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            A beautifully organized recipe with clear ingredients, cooking time,
            cuisine details, and simple step-by-step preparation.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Clock,
                label: "Time",
                value: `${recipe.cookingTime} min`,
              },
              {
                icon: Globe2,
                label: "Cuisine",
                value: recipe.cuisineType,
              },
              {
                icon: User,
                label: "Chef",
                value: recipe.author?.name || "Chef",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 + index * 0.08 }}
                  className="rounded-3xl border border-orange-100 bg-[#FAFAF7] p-4"
                >
                  <Icon className="mb-3 text-orange-500" size={22} />
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    {item.label}
                  </p>
                  <p className="mt-1 truncate font-bold text-gray-950">
                    {item.value}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={handleLike}
              disabled={likeLoading}
              className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-100"
            >
              <Heart
                size={20}
                className={liked ? "fill-red-500 text-red-500" : ""}
              />
              {likesCount}
            </button>

            {isOwner && (
              <>
                <Link to={`/recipes/${recipe._id}/edit`}>
                  <button className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600">
                    <Edit size={17} />
                    Edit
                  </button>
                </Link>

                <button
                  onClick={onDelete}
                  disabled={deleting}
                  className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-5 py-3 text-sm font-bold text-red-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-50"
                >
                  <Trash2 size={17} />
                  {deleting ? "Deleting..." : "Delete"}
                </button>
              </>
            )}
          </div>
        </motion.div>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.aside
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-[2rem] border border-orange-100 bg-white p-6 shadow-xl shadow-orange-100/50 lg:sticky lg:top-28 lg:self-start"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-200">
              <Utensils size={22} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                Fresh list
              </p>
              <h3 className="font-serif text-3xl font-bold text-gray-950">
                Ingredients
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {recipe.ingredients?.map((ingredient, index) => (
              <motion.div
                key={`${ingredient}-${index}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-[#FAFAF7] px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span className="font-semibold text-gray-800">
                  {ingredient}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.aside>

        <motion.section
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-[2rem] border border-orange-100 bg-white p-6 shadow-xl shadow-orange-100/50 md:p-8"
        >
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-white shadow-lg shadow-amber-100">
              <ListChecks size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-500">
                Step by step
              </p>
              <h3 className="font-serif text-4xl font-bold text-gray-950">
                Instructions
              </h3>
            </div>
          </div>

          {steps?.length > 1 ? (
            <div className="space-y-4">
              {steps.map((step, index) => (
                <motion.div
                  key={`${step}-${index}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.38, delay: index * 0.06 }}
                  className="rounded-3xl border border-orange-100 bg-[#FAFAF7] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50"
                >
                  <p className="mb-2 text-sm font-bold text-orange-600">
                    Step {index + 1}
                  </p>
                  <p className="leading-8 text-gray-700">{step}.</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="leading-8 text-gray-700">{recipe.instructions}</p>
          )}
        </motion.section>
      </section>
    </article>
  );
}