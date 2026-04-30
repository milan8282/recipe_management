import api from "./axios";

export const getRecipesApi = async (params = {}) => {
  const response = await api.get("/recipes", { params });
  return response.data;
};

export const getMyRecipesApi = async () => {
  const response = await api.get("/recipes/my");
  return response.data;
};

export const getLikedRecipesApi = async () => {
  const response = await api.get("/recipes/liked");
  return response.data;
};

export const getRecipeByIdApi = async (id) => {
  const response = await api.get(`/recipes/${id}`);
  return response.data;
};

export const createRecipeApi = async (formData) => {
  const response = await api.post("/recipes", formData);
  return response.data;
};

export const updateRecipeApi = async (id, formData) => {
  const response = await api.put(`/recipes/${id}`, formData);
  return response.data;
};

export const toggleLikeRecipeApi = async (id) => {
  const response = await api.patch(`/recipes/${id}/like`);
  return response.data;
};

export const deleteRecipeApi = async (id) => {
  const response = await api.delete(`/recipes/${id}`);
  return response.data;
};