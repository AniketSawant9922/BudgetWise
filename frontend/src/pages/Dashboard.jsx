import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [transactions, setTransactions] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  // ⭐ AI prediction states
  const [aiData, setAiData] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const COLORS = ["#4F46E5", "#22C55E", "#F97316", "#06B6D4", "#E11D48", "#8B5CF6"];

  // ==================== APIs ====================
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

  const fetchAnalytics = async () => {
    try {
      const catRes = await API.get("/analytics/category-summary");
      const monRes = await API.get("/analytics/monthly-summary");
      const formattedCat = Object.entries(catRes.data).map(([name, value]) => ({
        name,
        value
      }));
      setCategoryData(formattedCat);
      setMonthlyData(monRes.data);
    } catch (err) {
      console.error("Analytics error:", err);
    }
  };

  // ⭐ AI Prediction Fetch
  const fetchAiPrediction = async () => {
    try {
      setLoadingAi(true);
      const res = await API.get("/ai/predict-expenses");
      setAiData(res.data);
    } catch (err) {
      console.error("AI error:", err);
    } finally {
      setLoadingAi(false);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchTransactions();
    fetchAnalytics();
    fetchAiPrediction(); // ⭐ Important
  }, []);

  // ==================== Calculations ====================
  const totalIncome = transactions
    .filter((t) => t.type === "INCOME")
    .reduce((s, t) => s + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((s, t) => s + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const tips = [
    "Small savings every day lead to big achievements!",
    "A budget tells your money where to go instead of wondering where it went.",
    "Save before you spend — future you will thank you!",
    "Track your habits, not just your expenses.",
    "Every rupee saved is a step toward freedom."
  ];
  const tip = tips[Math.floor(Math.random() * tips.length)];

  return (
<div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-10 text-white">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              Welcome, {user.username ? user.username : "User"} 👋
            </h1>
            <p className="text-yellow-100/80 mt-3 text-lg font-medium">
              Here's your financial overview and insights
            </p>
          </div>

          <div className="mt-6 md:mt-0 relative group px-8 py-4 rounded-2xl font-bold text-xl overflow-hidden
                         bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500
                         hover:shadow-2xl hover:shadow-yellow-400/40 transition-all duration-300
                         border border-yellow-300/40 hover:border-yellow-300/80">
            <span className="relative z-10 text-gray-900">💼 Balance: ₹{balance.toFixed(2)}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

          <SummaryCard title="Total Income" amount={totalIncome} type="income" />
          <SummaryCard title="Total Expenses" amount={totalExpense} type="expense" />
          <SummaryCard title="Net Balance" amount={balance} type="balance" />
        </div>

        {/* ⭐ AI PREDICTION CARD */}
        <div className="relative group bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-700 text-white p-8 rounded-3xl shadow-2xl border border-purple-400/20 mb-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-400/5 to-indigo-400/5 opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
          
          <h2 className="relative z-10 text-3xl font-black mb-6 flex items-center gap-3">
            🤖 <span className="bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">AI Next-Month Prediction</span>
          </h2>

          <div className="relative z-10">
            {loadingAi ? (
              <p className="text-purple-100 animate-pulse text-lg">⏳ Generating prediction...</p>
            ) : aiData?.error ? (
              <p className="text-red-300 text-lg font-semibold">{aiData.error}</p>
            ) : (
              <>
                <p className="text-2xl font-bold text-purple-100 mb-2">S
                  Predicted Expense:
                  <span className="text-yellow-300 ml-3 text-4xl font-black">
                    ₹{(Number(aiData?.nextMonthPrediction) || 0).toFixed(2)}A
                  </span>
                </p>

                <p className="text-purple-200 mt-3 text-lg">
                  Based on your historical spending patterns and trends.
                </p>

                <Link
                  to="/analytics"
                  className="mt-6 inline-block relative group px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold rounded-xl hover:shadow-lg hover:shadow-yellow-400/50 transition-all duration-300 border border-yellow-300/40"
                >
                  <span className="relative z-10">View Full Analytics →</span>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* MINI CHARTS */}
        <MiniCharts
          categoryData={categoryData}
          monthlyData={monthlyData}
          COLORS={COLORS}
        />

        {/* RECENT TRANSACTIONS */}
        <RecentTransactions recent={recent} />

        {/* BUTTONS */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="flex gap-4 flex-wrap">
            {/* <button
              onClick={() => navigate("/transactions")}
              className="relative group px-8 py-3 rounded-xl font-bold text-lg overflow-hidden
                         bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600
                         hover:shadow-lg hover:shadow-indigo-500/40
                         text-white uppercase tracking-wide
                         border border-indigo-400/30 hover:border-indigo-400/60
                         active:scale-95 hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10">➕ Add Transactions</span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button> */}
            {/* <button
              onClick={() => navigate("/profile")}
              className="relative group px-8 py-3 rounded-xl font-bold text-lg overflow-hidden
                         bg-gradient-to-r from-yellow-400 to-amber-500
                         hover:shadow-lg hover:shadow-yellow-400/40
                         text-gray-900 uppercase tracking-wide
                         border border-yellow-300/40 hover:border-yellow-300/60
                         active:scale-95 hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10">👤 View Profile</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button> */}
          </div>
          <div className="bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-400/20 rounded-xl px-6 py-4 italic text-lg text-purple-100 backdrop-blur-sm">
            💬 "{tip}"
          </div>
        </div>

      </div>
    </div>
  );
}

/* ======================================================================================== */
/* COMPONENTS */
/* ======================================================================================== */

function SummaryCard({ title, amount, type }) {
  const config = {
    income: {
      icon: "💰",
      gradient: "from-cyan-400 via-blue-500 to-indigo-600",
      shadow: "shadow-cyan-500/40",
      borderColor: "border-cyan-300/20",
      hoverShadow: "hover:shadow-cyan-500/60"
    },
    expense: {
      icon: "💸",
      gradient: "from-orange-400 via-yellow-500 to-amber-600",
      shadow: "shadow-orange-500/40",
      borderColor: "border-orange-300/20",
      hoverShadow: "hover:shadow-orange-500/60"
    },
    balance: {
      icon: "📊",
      gradient: "from-pink-400 via-rose-500 to-pink-600",
      shadow: "shadow-pink-500/40",
      borderColor: "border-pink-300/20",
      hoverShadow: "hover:shadow-pink-500/60"
    }
  };

  const style = config[type];

  return (
    <div
      className={`relative group bg-gradient-to-br ${style.gradient} 
                  p-8 rounded-2xl text-white 
                  overflow-hidden cursor-pointer
                  transform hover:scale-105 transition-all duration-300
                  border ${style.borderColor}
                  ${style.shadow} shadow-2xl ${style.hoverShadow}`}
    >
      {/* Animated Border Glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
                      bg-gradient-to-r from-transparent via-white/10 to-transparent 
                      transition-opacity duration-300" />
      
      {/* Animated Background Shimmer */}
      <div className="absolute top-0 left-0 w-full h-full rounded-2xl 
                      bg-gradient-to-tr from-white/5 via-transparent to-white/10 
                      opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="text-5xl mb-3 filter drop-shadow-lg">{style.icon}</div>
        
        <h3 className="text-sm font-bold uppercase tracking-widest text-white/80 mb-2">
          {title}
        </h3>

        <p className="text-5xl font-black drop-shadow-2xl mb-1">
          ₹{amount.toFixed(2)}
        </p>

        <p className="text-xs text-white/70 leading-relaxed">
          {type === "income" && "💵 Total earnings accumulated"}
          {type === "expense" && "💳 Total spending tracked"}
          {type === "balance" && "📈 Net remaining balance"}
        </p>
      </div>
      
      {/* Decorative Corner Element */}
      <div className="absolute -top-10 -right-10 w-40 h-40 
                      bg-white/10 rounded-full blur-3xl 
                      group-hover:bg-white/20 transition-all duration-300" />
    </div>
  );
}

function MiniCharts({ categoryData, monthlyData, COLORS }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      {/* Pie Chart */}
      <div className="relative group bg-gradient-to-br from-slate-800 to-slate-900 text-white p-7 rounded-3xl shadow-xl border border-slate-700/50 h-80 overflow-hidden hover:border-slate-600 transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-700/10 to-slate-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <h3 className="relative z-10 text-2xl font-black mb-6 bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent text-center">
          Category-wise Spending
        </h3>

        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={100}>
                {categoryData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center text-slate-400 mt-12 relative z-10">No data available</p>
        )}
      </div>

      {/* Bar Chart */}
      <div className="relative group bg-gradient-to-br from-slate-800 to-slate-900 text-white p-7 rounded-3xl shadow-xl border border-slate-700/50 h-80 overflow-hidden hover:border-slate-600 transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-700/10 to-slate-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <h3 className="relative z-10 text-2xl font-black mb-6 bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent text-center">
          Monthly Income VS Expense
        </h3>

        {monthlyData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip contentStyle={{ backgroundColor: "#1f2937", border: "1px solid rgba(255,255,255,0.1)" }} />
              <Legend wrapperStyle={{ paddingTop: "20px" }} />
              <Bar dataKey="income" fill="#22C55E" radius={[8, 8, 0, 0]} />
              <Bar dataKey="expense" fill="#EF4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center text-slate-400 mt-12 relative z-10">No data available</p>
        )}
      </div>
    </div>
  );
}

function RecentTransactions({ recent }) {
  return (
    <div className="relative group bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-3xl shadow-2xl p-8 mb-12 border border-slate-700/50 overflow-hidden hover:border-slate-600 transition-all duration-300">
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-700/10 to-slate-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <h2 className="relative z-10 text-3xl font-black mb-6 bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
        Recent Transactions
      </h2>

      {recent.length > 0 ? (
        <div className="relative z-10 overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-600/50">
                <th className="p-4 text-left text-yellow-300 font-bold">Date</th>
                <th className="p-4 text-left text-yellow-300 font-bold">Type</th>
                <th className="p-4 text-left text-yellow-300 font-bold">Category</th>
                <th className="p-4 text-left text-yellow-300 font-bold">Amount</th>
                <th className="p-4 text-left text-yellow-300 font-bold">Description</th>
              </tr>
            </thead>

            <tbody>
              {recent.map((t) => (
                <tr key={t.id} className="border-b border-slate-700/30 hover:bg-slate-700/30 transition-all duration-200">
                  <td className="p-4 text-slate-300">{t.date}</td>
                  <td className="p-4">
                    <span
                      className={`px-4 py-2 rounded-lg text-sm font-bold inline-block ${
                        t.type === "INCOME"
                          ? "bg-green-500/20 text-green-300 border border-green-400/30"
                          : "bg-red-500/20 text-red-300 border border-red-400/30"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td className="p-4 text-slate-200 font-medium">{t.category}</td>
                  <td className="p-4 font-black text-yellow-300">₹{t.amount}</td>
                  <td className="p-4 text-slate-400">{t.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="relative z-10 text-slate-400 text-center py-8">
          No transactions found yet.
        </p>
      )}
    </div>
  );
}
