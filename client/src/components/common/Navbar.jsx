import { Link, NavLink, useNavigate } from "react-router-dom";
import { ChefHat, Heart, Menu, User, X } from "lucide-react";
import { useState } from "react";
import Button from "./Button";
import { APP_NAME } from "../../utils/constants";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Recipes", path: "/recipes" },
    { label: "My Recipes", path: "/my-recipes", protected: true },
    { label: "Create", path: "/recipes/create", protected: true },
  ];

  const visibleNavItems = navItems.filter(
    (item) => !item.protected || isAuthenticated
  );

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100/70 bg-[#FAFAF7]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-md shadow-orange-200">
            <ChefHat size={22} />
          </div>

          <span className="font-serif text-2xl font-bold tracking-tight text-gray-950">
            {APP_NAME}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-orange-600"
                    : "text-gray-600 hover:text-orange-600"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <Link
                to="/liked-recipes"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-red-100 bg-white text-red-500 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-50"
                title="Liked Recipes"
              >
                <Heart size={20} />
              </Link>

              <div className="flex items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-semibold text-gray-700">
                <User size={16} className="text-orange-500" />
                {user?.name}
              </div>

              <Button variant="secondary" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link to="/register">
                <Button>Join Free</Button>
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-gray-200 bg-white p-2 md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-orange-100 bg-[#FAFAF7] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {visibleNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                {item.label}
              </NavLink>
            ))}

            {isAuthenticated && (
              <NavLink
                to="/liked-recipes"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
              >
                <Heart size={18} />
                Liked Recipes
              </NavLink>
            )}

            {isAuthenticated ? (
              <div className="grid gap-3 pt-3">
                <div className="rounded-2xl border border-orange-100 bg-white px-4 py-3 text-sm font-semibold text-gray-700">
                  Logged in as {user?.name}
                </div>
                <Button variant="secondary" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-3">
                <Link to="/login" onClick={() => setOpen(false)}>
                  <Button variant="secondary" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setOpen(false)}>
                  <Button className="w-full">Join Free</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}