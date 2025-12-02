import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState({
    id: null,
    goalName: "",
    targetAmount: "",
    savedAmount: "",
    deadline: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchGoals = async () => {
    try {
      const res = await API.get("/goals");
      setGoals(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load goals");
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/goals", form);
      alert(isEditing ? "Goal updated!" : "Goal added!");
      resetForm();
      fetchGoals();
    } catch (err) {
      console.error(err);
      alert("Error saving goal");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (goal) => {
    setForm(goal);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this goal?")) return;
    await API.delete(`/goals/${id}`);
    fetchGoals();
  };

  const resetForm = () => {
    setForm({
      id: null,
      goalName: "",
      targetAmount: "",
      savedAmount: "",
      deadline: "",
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-10 text-white">
      <div className="max-w-6xl mx-auto rounded-3xl shadow-2xl p-10 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50">
        <h1 className="text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
          🎯 Savings Goals Tracker
        </h1>

        {/* Add/Edit Form */}
        <div className="mb-10 bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-2xl p-6 shadow-inner border border-slate-600/50">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-5 gap-4"
          >
            <input
              name="goalName"
              placeholder="Goal Name"
              value={form.goalName}
              onChange={handleChange}
              className="border border-slate-600 rounded-lg px-3 py-2 bg-slate-700 text-white placeholder-slate-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
              required
            />
            <input
              name="targetAmount"
              type="number"
              placeholder="Target (₹)"
              value={form.targetAmount}
              onChange={handleChange}
              className="border border-slate-600 rounded-lg px-3 py-2 bg-slate-700 text-white placeholder-slate-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
              required
            />
            <input
              name="savedAmount"
              type="number"
              placeholder="Saved (₹)"
              value={form.savedAmount}
              onChange={handleChange}
              className="border border-slate-600 rounded-lg px-3 py-2 bg-slate-700 text-white placeholder-slate-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
            />
            <input
              name="deadline"
              type="date"
              value={form.deadline}
              onChange={handleChange}
              className="border border-slate-600 rounded-lg px-3 py-2 bg-slate-700 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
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

        {/* Goal Cards */}
        {goals.length === 0 ? (
          <p className="text-center text-slate-300">No goals added yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((g) => {
              const progress = Math.min((g.savedAmount / g.targetAmount) * 100, 100);
              const remaining = g.targetAmount - g.savedAmount;

              return (
                <div
                  key={g.id}
                  className="relative group bg-gradient-to-br from-slate-800 to-slate-900 p-7 rounded-3xl shadow-xl border border-slate-700/50 h-80 overflow-hidden hover:border-slate-600 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-700/10 to-slate-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent mb-2">
                      {g.goalName}
                    </h3>
                    <p className="text-sm text-slate-400 mb-3">
                      Deadline: {g.deadline}
                    </p>

                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1 text-slate-300">
                        <span>Saved: ₹{g.savedAmount}</span>
                        <span>Target: ₹{g.targetAmount}</span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-2.5">
                        <div
                          className={`h-2.5 rounded-full ${
                            progress > 90
                              ? "bg-green-600"
                              : progress > 60
                              ? "bg-green-400"
                              : "bg-yellow-400"
                          }`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <p className="text-sm mt-2 text-slate-400">
                        Remaining: ₹{remaining.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex justify-end space-x-3 mt-4">
                      <button
                        onClick={() => handleEdit(g)}
                        className="text-yellow-400 hover:text-yellow-300 font-semibold transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(g.id)}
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
