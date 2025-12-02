import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({
    id: null,
    month: "",
    year: new Date().getFullYear(),
    category: "Food",
    limitAmount: "",
    spentAmount: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const categories = [
    "Food",
    "Rent",
    "Travel",
    "Bills",
    "Shopping",
    "Entertainment",
    "Health",
    "Education",
    "Other",
  ];

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const fetchBudgets = async () => {
    try {
      const res = await API.get("/budgets");
      setBudgets(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load budgets");
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/budgets", form);
      alert(isEditing ? "Budget updated successfully!" : "Budget added successfully!");
      resetForm();
      fetchBudgets();
    } catch (err) {
      console.error(err);
      alert("Error saving budget");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (b) => {
    setForm(b);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this budget?")) return;
    await API.delete(`/budgets/${id}`);
    fetchBudgets();
  };

  const resetForm = () => {
    setForm({
      id: null,
      month: "",
      year: new Date().getFullYear(),
      category: "Food",
      limitAmount: "",
      spentAmount: "",
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-10 text-white">
      <div className="max-w-6xl mx-auto rounded-3xl shadow-2xl p-10 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50">
        <h1 className="text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
          💰 Monthly Budgets
        </h1>

        {/* Add/Edit Form */}
        <div className="mb-10 bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-2xl p-6 shadow-inner border border-slate-600/50">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-6 gap-4"
          >
            <select
              name="month"
              value={form.month}
              onChange={handleChange}
              className="border border-slate-600 rounded-lg px-3 py-2 bg-slate-700 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
              required
            >
              <option value="">Select Month</option>
              {months.map((m, i) => (
                <option key={i} value={m}>{m}</option>
              ))}
            </select>

            <input
              name="year"
              type="number"
              value={form.year}
              onChange={handleChange}
              className="border border-slate-600 rounded-lg px-3 py-2 bg-slate-700 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="border border-slate-600 rounded-lg px-3 py-2 bg-slate-700 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
            >
              {categories.map((c, i) => (
                <option key={i} value={c}>{c}</option>
              ))}
            </select>

            <input
              name="limitAmount"
              type="number"
              placeholder="Budget Limit"
              value={form.limitAmount}
              onChange={handleChange}
              className="border border-slate-600 rounded-lg px-3 py-2 bg-slate-700 text-white placeholder-slate-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
              required
            />

            <input
              name="spentAmount"
              type="number"
              placeholder="Spent Amount"
              value={form.spentAmount}
              onChange={handleChange}
              className="border border-slate-600 rounded-lg px-3 py-2 bg-slate-700 text-white placeholder-slate-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
            />

            <button
              className={`${
                isEditing ? "bg-yellow-500 hover:bg-yellow-600" : "bg-indigo-600 hover:bg-indigo-700"
              } text-white px-4 py-2 rounded-lg font-semibold transition`}
              disabled={loading}
            >
              {isEditing ? "Update" : "Add"}
            </button>
          </form>
        </div>

        {/* Budget Cards */}
        {budgets.length === 0 ? (
          <p className="text-center text-slate-300">No budgets added yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {budgets.map((b) => {
              const progress = Math.min((b.spentAmount / b.limitAmount) * 100, 100);
              const remaining = b.limitAmount - (b.spentAmount || 0);

              return (
                <div
                  key={b.id}
                  className="relative group bg-gradient-to-br from-slate-800 to-slate-900 p-7 rounded-3xl shadow-xl border border-slate-700/50 h-80 overflow-hidden hover:border-slate-600 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-700/10 to-slate-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent mb-2">
                      {b.category}
                    </h3>
                    <p className="text-sm text-slate-400 mb-4">
                      {b.month} {b.year}
                    </p>
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-2 text-slate-300">
                        <span className="font-semibold">Spent: <span className="text-yellow-400">₹{b.spentAmount || 0}</span></span>
                        <span className="text-yellow-400 font-bold">{progress.toFixed(1)}%</span>
                        <span>Limit: <span className="text-cyan-400">₹{b.limitAmount}</span></span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-3 rounded-full transition-all duration-300 ${
                            progress > 90
                              ? "bg-gradient-to-r from-red-500 to-red-600"
                              : progress > 60
                              ? "bg-gradient-to-r from-yellow-500 to-yellow-600"
                              : "bg-gradient-to-r from-green-500 to-green-600"
                          }`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <p className="text-sm mt-2 text-slate-300 font-semibold">
                        Remaining: <span className={progress > 90 ? "text-red-400" : progress > 60 ? "text-yellow-400" : "text-green-400"}>₹{remaining.toFixed(2)}</span>
                      </p>
                    </div>
                    <div className="flex justify-end space-x-3 mt-4">
                      <button
                        onClick={() => handleEdit(b)}
                        className="text-yellow-400 hover:text-yellow-300 font-semibold transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="text-red-400 hover:text-red-300 font-semibold transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
