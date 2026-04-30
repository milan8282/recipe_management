import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Recipes from "../pages/Recipes";
import MyRecipes from "../pages/MyRecipes";
import LikedRecipes from "../pages/LikedRecipes";
import RecipeDetails from "../pages/RecipeDetails";
import CreateRecipe from "../pages/CreateRecipe";
import EditRecipe from "../pages/EditRecipe";
import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "recipes",
        element: <Recipes />,
      },
      {
        path: "my-recipes",
        element: (
          <ProtectedRoute>
            <MyRecipes />
          </ProtectedRoute>
        ),
      },
      {
        path: "liked-recipes",
        element: (
          <ProtectedRoute>
            <LikedRecipes />
          </ProtectedRoute>
        ),
      },
      {
        path: "recipes/create",
        element: (
          <ProtectedRoute>
            <CreateRecipe />
          </ProtectedRoute>
        ),
      },
      {
        path: "recipes/:id",
        element: <RecipeDetails />,
      },
      {
        path: "recipes/:id/edit",
        element: (
          <ProtectedRoute>
            <EditRecipe />
          </ProtectedRoute>
        ),
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
]);