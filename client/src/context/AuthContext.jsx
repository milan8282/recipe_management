import { createContext, useContext, useEffect, useState } from "react";
import { getMeApi, loginUserApi, registerUserApi } from "../api/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const token = localStorage.getItem("recipe_token");

  const login = async (formData) => {
    const response = await loginUserApi(formData);

    localStorage.setItem("recipe_token", response.data.token);
    localStorage.setItem("recipe_user", JSON.stringify(response.data.user));

    setUser(response.data.user);

    return response;
  };

  const register = async (formData) => {
    const response = await registerUserApi(formData);

    localStorage.setItem("recipe_token", response.data.token);
    localStorage.setItem("recipe_user", JSON.stringify(response.data.user));

    setUser(response.data.user);

    return response;
  };

  const logout = () => {
    localStorage.removeItem("recipe_token");
    localStorage.removeItem("recipe_user");
    setUser(null);
  };

  const loadUser = async () => {
    try {
      const storedUser = localStorage.getItem("recipe_user");

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }

      if (token) {
        const response = await getMeApi();
        setUser(response.data.user);
        localStorage.setItem("recipe_user", JSON.stringify(response.data.user));
      }
    } catch (error) {
      localStorage.removeItem("recipe_token");
      localStorage.removeItem("recipe_user");
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authLoading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};