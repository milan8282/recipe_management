import { Clock, Eye, Heart, Utensils } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { toggleLikeRecipeApi } from "../../api/recipeApi";
import { useAuth } from "../../context/AuthContext";

const fallbackImages = [
  "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
];

function getRecipeImage(recipe) {
  if (recipe?.imageUrl) return recipe.imageUrl;

  const titleLength = recipe?.title?.length || 0;
  return fallbackImages[titleLength % fallbackImages.length];
}

export default function RecipeCard({ recipe, index = 0, onLikeChange }) {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [likesCount, setLikesCount] = useState(recipe.likes?.length || 0);
  const [liked, setLiked] = useState(
    user?._id
      ? recipe.likes?.some((id) => id.toString() === user._id.toString())
      : false
  );
  const [likeLoading, setLikeLoading] = useState(false);

  const handleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      setLikeLoading(true);

      const response = await toggleLikeRecipeApi(recipe._id);

      setLiked(response.data.liked);
      setLikesCount(response.data.likesCount);

      if (onLikeChange) {
        onLikeChange(recipe._id, response.data.liked);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLikeLoading(false);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group overflow-hidden rounded-[2rem] border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100"
    >
      <div className="relative overflow-hidden">
        <Link to={`/recipes/${recipe._id}`}>
          <img
            src={getRecipeImage(recipe)}
            alt={recipe.title}
            className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = fallbackImages[0];
            }}
          />
        </Link>

        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-orange-600 shadow-sm backdrop-blur-md">
          {recipe.cuisineType}
        </div>

        <button
          onClick={handleLike}
          disabled={likeLoading}
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-105 hover:text-red-500"
        >
          <Heart
            size={20}
            className={
              liked ? "fill-red-500 text-red-500" : "text-gray-700"
            }
          />
        </button>
      </div>

      <div className="p-6">
        <Link to={`/recipes/${recipe._id}`}>
          <h3 className="font-serif text-2xl font-bold leading-tight text-gray-950 transition-colors group-hover:text-orange-600">
            {recipe.title}
          </h3>

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
            {recipe.instructions}
          </p>
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 font-semibold text-orange-700">
            <Clock size={15} />
            {recipe.cookingTime} min
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700">
            <Utensils size={15} />
            {recipe.ingredients?.length || 0} items
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 font-semibold text-red-600">
            <Heart size={15} className={liked ? "fill-red-500" : ""} />
            {likesCount}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
          <p className="text-sm text-gray-500">
            By{" "}
            <span className="font-semibold text-gray-800">
              {recipe.author?.name || "Chef"}
            </span>
          </p>

          <Link
            to={`/recipes/${recipe._id}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-600"
          >
            View <Eye size={16} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}