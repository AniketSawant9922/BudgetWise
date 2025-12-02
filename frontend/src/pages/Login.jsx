import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../services/api";

export default function Login() {
  const nav = useNavigate();
  const [data, setData] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  const change = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/login", data);
      localStorage.setItem("token", res.data.token);
      alert(`Welcome back, ${res.data.username}!`);
      nav("/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Invalid credentials!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex justify-center items-center">
      <motion.div
        className="w-full max-w-md rounded-3xl shadow-2xl overflow-hidden backdrop-blur-md bg-white/10 border border-white/20 mx-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {/* Form */}
        <motion.div
          className="p-10 flex flex-col justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-center text-white mb-2">
            Welcome Back
          </h2>
          <p className="text-center text-gray-200 mb-6">Log in to BudgetWise</p>
          <form onSubmit={submit} className="space-y-5">
            <input
              name="username"
              type="text"
              placeholder="Enter Username"
              onChange={change}
              value={data.username}
              className="w-full px-4 py-3 border border-white/20 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none backdrop-blur-sm"
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Enter Password"
              onChange={change}
              value={data.password}
              className="w-full px-4 py-3 border border-white/20 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none backdrop-blur-sm"
              required
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
            >
              {loading ? "Signing in..." : "Login"}
            </motion.button>
          </form>

          <p className="text-center text-gray-300 mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-indigo-300 font-semibold hover:text-indigo-200 transition"
            >
              Create one
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
