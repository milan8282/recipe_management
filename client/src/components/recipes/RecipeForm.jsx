import { useRef, useState } from "react";
import {
  Clock,
  FileText,
  Globe2,
  Image,
  ImagePlus,
  ListPlus,
  Plus,
  Save,
  UploadCloud,
  X,
} from "lucide-react";
import Input from "../common/Input";
import Button from "../common/Button";
import { uploadRecipeImageApi } from "../../api/uploadApi";

export default function RecipeForm({
  initialValues,
  onSubmit,
  loading = false,
  submitLabel = "Save Recipe",
}) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: initialValues?.title || "",
    imageUrl: initialValues?.imageUrl || "",
    cuisineType: initialValues?.cuisineType || "",
    cookingTime: initialValues?.cookingTime || "",
    instructions: initialValues?.instructions || "",
  });

  const [ingredientInput, setIngredientInput] = useState("");
  const [ingredients, setIngredients] = useState(initialValues?.ingredients || []);
  const [error, setError] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleChange = (e) => {
    setError("");

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageSelect = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG, and WEBP images are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      return;
    }

    try {
      setUploadingImage(true);
      setError("");

      const response = await uploadRecipeImageApi(file);

      setFormData((prev) => ({
        ...prev,
        imageUrl: response.data.imageUrl,
      }));
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Image upload failed. Please try again."
      );
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const addIngredient = () => {
    const value = ingredientInput.trim();

    if (!value) return;

    if (ingredients.some((item) => item.toLowerCase() === value.toLowerCase())) {
      setError("This ingredient is already added.");
      return;
    }

    setIngredients([...ingredients, value]);
    setIngredientInput("");
    setError("");
  };

  const removeIngredient = (ingredient) => {
    setIngredients(ingredients.filter((item) => item !== ingredient));
  };

  const handleIngredientKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addIngredient();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.title ||
      !formData.cuisineType ||
      !formData.cookingTime ||
      !formData.instructions
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (ingredients.length === 0) {
      setError("Please add at least one ingredient.");
      return;
    }

    if (Number(formData.cookingTime) <= 0) {
      setError("Cooking time must be greater than 0.");
      return;
    }

    onSubmit({
      ...formData,
      cookingTime: Number(formData.cookingTime),
      ingredients,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-orange-100 bg-white/90 p-6 shadow-2xl shadow-orange-100/60 backdrop-blur-xl md:p-8"
    >
      {error && (
        <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
          {error}
        </div>
      )}

      <div className="mb-8">
        <label className="mb-3 block text-sm font-semibold text-gray-800">
          Recipe Image
        </label>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleImageSelect}
          className="hidden"
        />

        {formData.imageUrl ? (
          <div className="relative overflow-hidden rounded-[2rem] border border-orange-100 bg-[#FAFAF7] p-3">
            <img
              src={formData.imageUrl}
              alt="Recipe preview"
              className="h-72 w-full rounded-[1.5rem] object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1200&q=80";
              }}
            />

            <div className="absolute inset-x-6 bottom-6 flex flex-wrap gap-3 rounded-3xl border border-white/40 bg-white/80 p-3 shadow-lg backdrop-blur-xl">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingImage}
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 disabled:opacity-60"
              >
                <UploadCloud size={17} />
                {uploadingImage ? "Uploading..." : "Change Image"}
              </button>

              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, imageUrl: "" }))
                }
                className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-5 py-2.5 text-sm font-bold text-red-600 transition-all duration-300 hover:bg-red-50"
              >
                <X size={17} />
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploadingImage}
            className="flex min-h-[240px] w-full flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-orange-200 bg-orange-50/40 px-6 text-center transition-all duration-300 hover:border-orange-400 hover:bg-orange-50"
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-orange-500 shadow-sm">
              {uploadingImage ? (
                <UploadCloud className="animate-pulse" size={30} />
              ) : (
                <ImagePlus size={30} />
              )}
            </div>

            <p className="font-serif text-2xl font-bold text-gray-950">
              {uploadingImage ? "Uploading image..." : "Upload recipe image"}
            </p>

            <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
              Choose a JPG, PNG, or WEBP image under 5MB. A beautiful image makes
              the recipe feel premium.
            </p>
          </button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="relative md:col-span-2">
          <Input
            label="Recipe Title"
            name="title"
            placeholder="Example: Paneer Butter Masala"
            value={formData.title}
            onChange={handleChange}
            className="pl-12"
          />
          <FileText
            size={18}
            className="absolute left-4 top-[43px] text-gray-400"
          />
        </div>

        <div className="relative md:col-span-2">
          <Input
            label="Recipe Image URL"
            name="imageUrl"
            placeholder="Image URL will appear here after upload..."
            value={formData.imageUrl}
            onChange={handleChange}
            className="pl-12"
          />
          <Image
            size={18}
            className="absolute left-4 top-[43px] text-gray-400"
          />
          <p className="mt-2 text-xs font-medium text-gray-400">
            You can upload an image above or paste an external image URL.
          </p>
        </div>

        <div className="relative">
          <Input
            label="Cuisine Type"
            name="cuisineType"
            placeholder="Example: Indian, Italian, Mexican"
            value={formData.cuisineType}
            onChange={handleChange}
            className="pl-12"
          />
          <Globe2
            size={18}
            className="absolute left-4 top-[43px] text-gray-400"
          />
        </div>

        <div className="relative">
          <Input
            label="Cooking Time"
            type="number"
            name="cookingTime"
            placeholder="Example: 35"
            value={formData.cookingTime}
            onChange={handleChange}
            className="pl-12"
          />
          <Clock
            size={18}
            className="absolute left-4 top-[43px] text-gray-400"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-gray-800">
            Ingredients
          </label>

          <div className="flex gap-3">
            <div className="relative flex-1">
              <ListPlus
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={ingredientInput}
                onChange={(e) => setIngredientInput(e.target.value)}
                onKeyDown={handleIngredientKeyDown}
                placeholder="Type ingredient and press Enter"
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-3 pl-12 text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <button
              type="button"
              onClick={addIngredient}
              className="flex h-[50px] w-[54px] items-center justify-center rounded-2xl bg-orange-500 text-white shadow-md shadow-orange-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600"
            >
              <Plus size={20} />
            </button>
          </div>

          {ingredients.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {ingredients.map((ingredient) => (
                <span
                  key={ingredient}
                  className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700"
                >
                  {ingredient}
                  <button
                    type="button"
                    onClick={() => removeIngredient(ingredient)}
                    className="rounded-full bg-orange-100 p-1 text-orange-600 hover:bg-orange-200"
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-gray-800">
            Instructions
          </label>

          <textarea
            name="instructions"
            placeholder="Write cooking instructions step by step..."
            value={formData.instructions}
            onChange={handleChange}
            rows={8}
            className="w-full resize-none rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          type="submit"
          disabled={loading || uploadingImage}
          className="inline-flex items-center justify-center gap-2"
        >
          <Save size={18} />
          {loading ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}