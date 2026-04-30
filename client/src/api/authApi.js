import api from "./axios";

export const registerUserApi = async (formData) => {
  const response = await api.post("/auth/register", formData);
  return response.data;
};

export const loginUserApi = async (formData) => {
  const response = await api.post("/auth/login", formData);
  return response.data;
};

export const getMeApi = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};