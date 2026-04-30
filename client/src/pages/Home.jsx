import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChefHat,
  Clock,
  Search,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import { getRecipesApi } from "../api/recipeApi";
import RecipeCard from "../components/recipes/RecipeCard";

const cuisineItems = [
  "Indian",
  "Italian",
  "Mexican",
  "Chinese",
  "Thai",
  "Healthy",
  "Dessert",
];

export default function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLatestRecipes = async () => {
    try {
      setLoading(true);
      const response = await getRecipesApi();
      setRecipes((response.data.recipes || []).slice(0, 6));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/recipes?search=${encodeURIComponent(search.trim())}`);
    } else {
      navigate("/recipes");
    }
  };

  useEffect(() => {
    fetchLatestRecipes();
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute bottom-10 left-0 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
              <Sparkles size={16} />
              Discover, save and manage premium recipes
            </div>

            <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-gray-950 md:text-7xl">
              Cook beautifully, organize effortlessly.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              A refined recipe management experience built for food lovers.
              Create your own recipes, explore cuisines, like your favorites,
              and manage every dish with elegance.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-8 flex max-w-xl items-center gap-3 rounded-full border border-orange-100 bg-white p-2 shadow-xl shadow-orange-100/70"
            >
              <div className="pl-4 text-gray-400">
                <Search size={20} />
              </div>

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by ingredients or cuisine..."
                className="flex-1 bg-transparent px-2 py-3 text-sm outline-none placeholder:text-gray-400"
              />

              <Button type="submit" className="hidden sm:block">
                Explore
              </Button>
            </form>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Star className="fill-amber-400 text-amber-400" size={18} />
                Premium recipe experience
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-orange-500" />
                Fast recipe creation
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {cuisineItems.slice(0, 5).map((item) => (
                <button
                  key={item}
                  onClick={() =>
                    navigate(`/recipes?cuisineType=${encodeURIComponent(item)}`)
                  }
                  className="rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[2.5rem] bg-white p-3 shadow-2xl shadow-orange-100">
              <img
                src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1200&q=80"
                alt="Premium recipe"
                className="h-[520px] w-full rounded-[2rem] object-cover"
              />
            </div>

            <div className="absolute -bottom-7 left-8 rounded-3xl border border-orange-100 bg-white/90 p-5 shadow-xl backdrop-blur-xl">
              <p className="text-sm font-semibold text-gray-500">
                Today&apos;s featured
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-gray-950">
                Mediterranean Bowl
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Fresh, colorful and ready in 20 minutes.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-500">
                Fresh From Community
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold text-gray-950">
                Latest recipes
              </h2>
            </div>

            <Link
              to="/recipes"
              className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700"
            >
              View all recipes <ArrowRight size={18} />
            </Link>
          </div>

          {loading && (
            <div className="grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-[430px] animate-pulse rounded-[2rem] bg-white shadow-sm"
                />
              ))}
            </div>
          )}

          {!loading && recipes.length === 0 && (
            <div className="rounded-[2rem] border border-orange-100 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-orange-500">
                <ChefHat size={30} />
              </div>

              <h3 className="font-serif text-3xl font-bold text-gray-950">
                No recipes yet
              </h3>

              <p className="mx-auto mt-3 max-w-md text-gray-500">
                Create your first recipe and it will appear here beautifully.
              </p>

              <Link to="/recipes/create" className="mt-6 inline-block">
                <Button>Create Recipe</Button>
              </Link>
            </div>
          )}

          {!loading && recipes.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {recipes.map((recipe, index) => (
                <RecipeCard key={recipe._id} recipe={recipe} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gray-950 p-8 text-white shadow-2xl shadow-orange-100 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-orange-200">
                <Utensils size={16} />
                Build your private recipe book
              </div>

              <h2 className="font-serif text-4xl font-bold leading-tight md:text-5xl">
                Save every dish worth remembering.
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-300">
                Add your own recipes, manage personal creations, and keep your
                favorite meals one click away.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link to="/recipes/create">
                <Button>Create Recipe</Button>
              </Link>

              <Link to="/recipes">
                <Button
                  variant="secondary"
                  className="border-white/10 bg-white/10 text-white hover:bg-white/20"
                >
                  Explore Recipes
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}