import React, { useEffect, useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [user, setUser] = useState({});
  const [form, setForm] = useState({
    id: null,
    type: "EXPENSE",
    category: "Food",
    amount: "",
    description: "",
    date: new Date().toISOString().slice(0, 10),
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    try {
      const res = await API.get("/user/profile");
      setUser(res.data);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  const fetchTransactions = async () => {
    try {
      const res = await API.get("/transactions");
      setTransactions(res.data);
    } catch (err) {
      console.error("Error fetching transactions:", err);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchTransactions();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addOrUpdate = async (e) => {
    e.preventDefault();
    if (!form.amount || form.amount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }
    setLoading(true);
    try {
      if (isEditing) {
        await API.put(`/transactions/${form.id}`, form);
        alert("✅ Transaction updated successfully!");
      } else {
        await API.post("/transactions", form);
        alert("✅ Transaction added successfully!");
      }
      resetForm();
      fetchTransactions();
    } catch (err) {
      console.error(err);
      alert("⚠️ Error saving transaction");
    } finally {
      setLoading(false);
    }
  };

  const deleteTx = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?"))
      return;
    try {
      await API.delete(`/transactions/${id}`);
      fetchTransactions();
    } catch (err) {
      console.error(err);
    }
  };

  const editTx = (tx) => {
    setForm({ ...tx });
    setIsEditing(true);
  };

  const resetForm = () => {
    setForm({
      id: null,
      type: "EXPENSE",
      category: "Food",
      amount: "",
      description: "",
      date: new Date().toISOString().slice(0, 10),
    });
    setIsEditing(false);
  };

  const totalIncome = transactions
    .filter((t) => t.type === "INCOME")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const categories = [
    "Food",
    "Rent",
    "Travel",
    "Bills",
    "Shopping",
    "Entertainment",
    "Salary",
    "Other",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 px-6 text-white">
      <motion.div
        className="max-w-6xl mx-auto bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl p-10 group relative overflow-hidden transition-all duration-300 hover:border-slate-600"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-700/10 to-slate-600/5 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300" />
        {/* 👤 Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-slate-700/50 pb-5 relative z-10">
          <div>
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
              Welcome, {user.username ? user.username : "User"} 👋
            </h1>
            <p className="text-slate-400 mt-2 text-lg">
              Track and manage your daily income & expenses.
            </p>
          </div>
          <div className="mt-5 md:mt-0 relative group px-8 py-4 rounded-2xl font-bold text-xl overflow-hidden
                         bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500
                         hover:shadow-2xl hover:shadow-yellow-400/40 transition-all duration-300
                         border border-yellow-300/40 hover:border-yellow-300/80">
            <span className="relative z-10 text-gray-900">💼 Current Balance: ₹{balance.toFixed(2)}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>

        {/* 💰 Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative group bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 p-8 rounded-2xl text-white overflow-hidden cursor-pointer transform transition-all duration-300 border border-cyan-300/20 shadow-cyan-500/40 shadow-2xl hover:shadow-cyan-500/60"
          >
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-opacity duration-300" />
            <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-gradient-to-tr from-white/5 via-transparent to-white/10 opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/80 mb-2">Total Income</h3>
              <p className="text-5xl font-black drop-shadow-2xl mb-1">₹{totalIncome.toFixed(2)}</p>
              <p className="text-xs text-white/70">💵 All your income sources</p>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-300" />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative group bg-gradient-to-br from-orange-400 via-yellow-500 to-amber-600 p-8 rounded-2xl text-white overflow-hidden cursor-pointer transform transition-all duration-300 border border-orange-300/20 shadow-orange-500/40 shadow-2xl hover:shadow-orange-500/60"
          >
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-opacity duration-300" />
            <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-gradient-to-tr from-white/5 via-transparent to-white/10 opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/80 mb-2">Total Expense</h3>
              <p className="text-5xl font-black drop-shadow-2xl mb-1">₹{totalExpense.toFixed(2)}</p>
              <p className="text-xs text-white/70">💳 All your spendings combined</p>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-300" />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative group bg-gradient-to-br from-pink-400 via-rose-500 to-pink-600 p-8 rounded-2xl text-white overflow-hidden cursor-pointer transform transition-all duration-300 border border-pink-300/20 shadow-pink-500/40 shadow-2xl hover:shadow-pink-500/60"
          >
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-opacity duration-300" />
            <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-gradient-to-tr from-white/5 via-transparent to-white/10 opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/80 mb-2">Net Balance</h3>
              <p className="text-5xl font-black drop-shadow-2xl mb-1">₹{balance.toFixed(2)}</p>
              <p className="text-xs text-white/70">📈 Remaining funds</p>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-300" />
          </motion.div>
        </div>

        {/* 🧾 Add / Edit Transaction Form */}
        <motion.form
          onSubmit={addOrUpdate}
          className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-12 bg-slate-700/30 p-6 rounded-2xl shadow-inner border border-slate-700/50 relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <select
            name="type"
            value={form.type}
            onChange={change}
            className="bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
          >
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </select>

          <select
            name="category"
            value={form.category}
            onChange={change}
            className="bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
          >
            {categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            name="amount"
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={change}
            className="bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all placeholder-slate-400"
            required
          />
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={change}
            className="bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
          />
          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={change}
            className="bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all placeholder-slate-400"
          />

          <div className="flex gap-2">
            <button
              disabled={loading}
              className={`${
                isEditing ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900" : "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white"
              } px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 font-semibold uppercase tracking-wide`}
            >
              {isEditing ? "Update" : "Add"}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gradient-to-r from-slate-600 to-slate-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 font-semibold uppercase tracking-wide"
              >
                Cancel
              </button>
            )}
          </div>
        </motion.form>

        {/* 📋 Transactions Table */}
        <motion.div
          className="overflow-x-auto bg-slate-700/20 rounded-2xl shadow-lg p-4 border border-slate-700/50 relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent mb-6 text-center">
            Transaction History
          </h2>

          <table className="min-w-full border rounded-lg text-slate-100">
            <thead className="bg-slate-700/50 border-b border-slate-600">
              <tr>
                <th className="p-3 text-left text-slate-200 font-semibold">Date</th>
                <th className="p-3 text-left text-slate-200 font-semibold">Type</th>
                <th className="p-3 text-left text-slate-200 font-semibold">Category</th>
                <th className="p-3 text-left text-slate-200 font-semibold">Amount</th>
                <th className="p-3 text-left text-slate-200 font-semibold">Description</th>
                <th className="p-3 text-center text-slate-200 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length > 0 ? (
                transactions.map((t) => (
                  <tr
                    key={t.id}
                    className="border-b border-slate-700/50 hover:bg-slate-700/30 transition text-slate-100"
                  >
                    <td className="p-3 text-slate-300">{t.date}</td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          t.type === "INCOME"
                            ? "bg-green-500/20 text-green-300 border border-green-500/30"
                            : "bg-red-500/20 text-red-300 border border-red-500/30"
                        }`}
                      >
                        {t.type}
                      </span>
                    </td>
                    <td className="p-3 text-slate-300">{t.category}</td>
                    <td className="p-3 font-semibold text-slate-100">₹{t.amount}</td>
                    <td className="p-3 text-slate-300">{t.description}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => editTx(t)}
                        className="text-yellow-400 hover:text-yellow-300 font-semibold mr-4 transition"
                      >
                        ✏ Edit
                      </button>
                      <button
                        onClick={() => deleteTx(t.id)}
                        className="text-red-400 hover:text-red-300 font-semibold transition"
                      >
                        ❌ Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center text-slate-400 py-10 italic"
                  >
                    No transactions yet — start by adding your first one 💡
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </motion.div>
      </motion.div>
    </div>
  );
}
