import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <motion.nav
     className="backdrop-blur-md bg-gradient-to-r 
           from-slate-900/95 via-purple-900/90 to-slate-900/95 
           shadow-xl sticky top-0 z-50 border-b border-white/10"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center px-6 py-3 text-white">

        {/* 💰 Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-extrabold tracking-wide hover:scale-105 transition-transform"
        >
         <span className="text-3xl"></span>
<span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-lime-500 bg-clip-text text-transparent font-bold text-4xl tracking-tight">
  BudgetWise
</span>
        </Link>

        {/* 📱 Mobile Toggle */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-white hover:scale-110 transition"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* 🔗 Navigation */}
        <div
          className={`${
            isMenuOpen
              ? "flex flex-col absolute top-20 left-0 w-full bg-indigo-800/95 py-5 space-y-4 md:hidden"
              : "hidden md:flex"
          } md:flex md:items-center md:space-x-7 text-lg font-medium`}
        >
          {!token ? (
            <>
              <Link className="hover:text-yellow-300" to="/signup">Signup</Link>
              <Link className="hover:text-yellow-300" to="/login">Login</Link>
            </>
          ) : (
            <>
              {/* <Link to="/dashboard" className="hover:text-yellow-300">Dashboard</Link>
              <Link to="/transactions" className="hover:text-yellow-300">Transactions</Link>
              <Link to="/budgets" className="hover:text-yellow-300">Budgets</Link>
              <Link to="/goals" className="hover:text-yellow-300">Goals</Link>
              <Link to="/analytics" className="hover:text-yellow-300">Analytics</Link>
              <Link to="/forum" className="hover:text-yellow-300">Forum</Link>
              <Link to="/reports" className="hover:text-yellow-300">Reports</Link> */}
              <Link to="/profile" className="hover:text-yellow-300">Profile</Link>

              {/* ⭐ AI HELP — Premium Button */}
              <Link
                to="/chatbot"
                className="relative group px-5 py-2.5 rounded-lg font-semibold overflow-hidden transition-all duration-300
                           bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600
                           hover:shadow-lg hover:shadow-blue-500/50
                           text-white text-sm uppercase tracking-wide
                           border border-cyan-400/20 hover:border-cyan-400/60
                           active:scale-95 hover:scale-105"
              >
                <span className="relative z-10">✨ AI Help</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>

              {/* 🔴 Logout — Premium Button */}
              <button
                onClick={handleLogout}
                className="relative group px-5 py-2.5 rounded-lg font-semibold overflow-hidden transition-all duration-300
                           bg-gradient-to-r from-red-500 via-red-600 to-rose-600
                           hover:shadow-lg hover:shadow-red-500/50
                           text-white text-sm uppercase tracking-wide
                           border border-red-400/20 hover:border-red-400/60
                           active:scale-95 hover:scale-105"
              >
                <span className="relative z-10">🚪 Logout</span>
                <div className="absolute inset-0 bg-gradient-to-r from-rose-600 via-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
