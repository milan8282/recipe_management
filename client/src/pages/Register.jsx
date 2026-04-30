import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChefHat, Lock, Mail, Sparkles, User } from "lucide-react";
import { motion } from "framer-motion";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setError("");

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.password) {
      setError("Please fill all required fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      await register(formData);
      navigate("/recipes");
    } catch (err) {
      setError(
        err?.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden px-6 py-16">
      <div className="absolute right-0 top-16 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="mx-auto w-full max-w-md"
        >
          <div className="rounded-[2rem] border border-orange-100 bg-white/90 p-8 shadow-2xl shadow-orange-100/70 backdrop-blur-xl">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-200">
                <ChefHat size={30} />
              </div>

              <h2 className="font-serif text-4xl font-bold text-gray-950">
                Create Account
              </h2>
              <p className="mt-3 text-sm text-gray-500">
                Start managing your own beautiful recipe collection.
              </p>
            </div>

            {error && (
              <div className="mb-5 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="relative">
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  placeholder="Milan User"
                  value={formData.name}
                  onChange={handleChange}
                  className="pl-12"
                />
                <User
                  size={18}
                  className="absolute left-4 top-[43px] text-gray-400"
                />
              </div>

              <div className="relative">
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  placeholder="milan@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-12"
                />
                <Mail
                  size={18}
                  className="absolute left-4 top-[43px] text-gray-400"
                />
              </div>

              <div className="relative">
                <Input
                  label="Password"
                  type="password"
                  name="password"
                  placeholder="Minimum 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className="pl-12"
                />
                <Lock
                  size={18}
                  className="absolute left-4 top-[43px] text-gray-400"
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Creating account..." : "Create Account"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-orange-600 hover:text-orange-700"
              >
                Login
              </Link>
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
            <Sparkles size={16} />
            Build your private recipe library
          </div>

          <h1 className="font-serif text-6xl font-bold leading-tight text-gray-950">
            Save every dish worth remembering.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Create, edit, and organize recipes with a calm, premium interface
            designed for people who love food and beautiful products.
          </p>

          <div className="mt-10 overflow-hidden rounded-[2.5rem] bg-white p-3 shadow-2xl shadow-orange-100">
            <img
              src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1100&q=80"
              alt="Recipe preparation"
              className="h-[420px] w-full rounded-[2rem] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}