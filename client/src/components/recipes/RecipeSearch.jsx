import { Filter, Search } from "lucide-react";

export default function RecipeSearch({
  search,
  setSearch,
  cuisineType,
  setCuisineType,
}) {
  return (
    <div className="rounded-[2rem] border border-orange-100 bg-white p-4 shadow-sm shadow-orange-100/50">
      <div className="grid gap-4 md:grid-cols-[1fr_280px]">
        <div className="relative">
          <Search
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search recipes by title, ingredient or cuisine..."
            className="w-full rounded-2xl border border-gray-200 bg-[#FAFAF7] px-5 py-4 pl-13 text-sm font-medium outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
          />
        </div>

        <div className="relative">
          <Filter
            size={18}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <select
            value={cuisineType}
            onChange={(e) => setCuisineType(e.target.value)}
            className="w-full appearance-none rounded-2xl border border-gray-200 bg-[#FAFAF7] px-5 py-4 pl-13 text-sm font-semibold text-gray-700 outline-none transition-all duration-300 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
          >
            <option value="">All Cuisines</option>
            <option value="Indian">Indian</option>
            <option value="Italian">Italian</option>
            <option value="Mexican">Mexican</option>
            <option value="Chinese">Chinese</option>
            <option value="Thai">Thai</option>
            <option value="Healthy">Healthy</option>
            <option value="Dessert">Dessert</option>
          </select>
        </div>
      </div>
    </div>
  );
}