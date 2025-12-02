import React from "react";
import API from "../services/api";
import { motion } from "framer-motion";

export default function Reports() {
  // ✅ Function to handle file download (PDF/CSV)
  const downloadFile = async (type) => {
    const endpoint = type === "pdf" ? "/reports/export-pdf" : "/reports/export-csv";
    const fileType = type === "pdf" ? "application/pdf" : "text/csv";
    const fileName = type === "pdf" ? "BudgetWise_Report.pdf" : "BudgetWise_Report.csv";

    try {
      const res = await API.get(endpoint, { responseType: "blob" });

      // Create a download link for the blob data
      const url = window.URL.createObjectURL(new Blob([res.data], { type: fileType }));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Export failed:", err);
      alert("⚠️ Something went wrong while exporting the report.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center text-white p-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative group bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl shadow-2xl p-10 max-w-xl w-full text-center border border-slate-700/50 overflow-hidden hover:border-slate-600 transition-all duration-300"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-700/10 to-slate-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
            📊 Export Financial Reports
          </h1>
          <p className="text-slate-300 mb-10 text-lg">
            You can download your BudgetWise data as PDF or CSV format for record keeping or analysis.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            {/* PDF Download Button */}
            <motion.button
              onClick={() => downloadFile("pdf")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:shadow-lg hover:shadow-indigo-500/40 text-white font-semibold px-8 py-3 rounded-xl shadow-md transition duration-300 uppercase tracking-wide"
            >
              📄 Download PDF
            </motion.button>

            {/* CSV Download Button */}
            <motion.button
              onClick={() => downloadFile("csv")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:shadow-lg hover:shadow-green-500/40 text-white font-semibold px-8 py-3 rounded-xl shadow-md transition duration-300 uppercase tracking-wide"
            >
              📊 Download CSV
            </motion.button>
          </div>

          <p className="text-sm text-slate-400 mt-8">
            *Reports are auto-generated from your transaction data.*
          </p>
        </div>
      </motion.div>
    </div>
  );
}
