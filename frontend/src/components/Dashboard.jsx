import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import '../styles/Dashboard.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const balanceData = {
    currentBalance: 8200,
    totalIncome: 1550,
    totalExpenses: 5210
  };

  const latestTransactions = [
    { name: 'Amazon Prime', amount: 43.9, type: 'income' },
    { name: 'Netflix', amount: 70.2, type: 'income' },
    { name: 'Uber Ride', amount: 15.0, type: 'expense' }
  ];

  const amountTransfers = [
    { amount: 1200, label: 'Sent' },
    { amount: 4500, label: 'Received' }
  ];

  // Chart Data
  const expenseChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Income',
        data: [1500, 2000, 1800, 2200, 1550, 1800],
        borderColor: '#48bb78',
        backgroundColor: 'rgba(72, 187, 120, 0.2)',
        tension: 0.4,
      },
      {
        label: 'Expenses',
        data: [1200, 1800, 1600, 1900, 1300, 1700],
        borderColor: '#e53e3e',
        backgroundColor: 'rgba(229, 62, 62, 0.2)',
        tension: 0.4,
      }
    ]
  };

  const categoryChartData = {
    labels: ['Shopping', 'Bills', 'Food', 'Entertainment', 'Transport'],
    datasets: [{
      data: [30, 25, 20, 15, 10],
      backgroundColor: [
        '#667eea',
        '#764ba2',
        '#48bb78',
        '#ecc94b',
        '#e53e3e',
      ],
      borderWidth: 0,
    }]
  };

  const monthlyBarChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Expenses',
        data: [1200, 900, 1100, 800],
        backgroundColor: 'rgba(102, 126, 234, 0.6)',
        borderRadius: 6,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  const doughnutOptions = {
    ...chartOptions,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  const barOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">Project Expense Tracking Software</h1>
      
      <div className="stats-container">
        <div className="stat-card current-balance">
          <h3>Current Balance</h3>
          <p className="amount">${balanceData.currentBalance}</p>
        </div>
        <div className="stat-card total-income">
          <h3>Total Income</h3>
          <p className="amount">${balanceData.totalIncome}</p>
        </div>
        <div className="stat-card total-expenses">
          <h3>Total Expenses</h3>
          <p className="amount">${balanceData.totalExpenses}</p>
        </div>
      </div>

      <div className="dashboard-content-grid">
        <div className="chart-section expense-trend">
          <h2>Income vs Expenses</h2>
          <div className="chart-container">
            <Line data={expenseChartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-section category-distribution">
          <h2>Expense by Category</h2>
          <div className="chart-container">
            <Doughnut data={categoryChartData} options={doughnutOptions} />
          </div>
        </div>

        <div className="chart-section weekly-expenses">
          <h2>Monthly Breakdown</h2>
          <div className="chart-container">
            <Bar data={monthlyBarChartData} options={barOptions} />
          </div>
        </div>

        <div className="transactions-section">
          <h2>Latest Transactions</h2>
          <div className="transactions-list">
            {latestTransactions.map((transaction, index) => (
              <div key={index} className="transaction-item">
                <span className="transaction-name">{transaction.name}</span>
                <span className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'income' ? '+' : '-'}${transaction.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="transfers-section">
          <h2>Amount Transfer</h2>
          <div className="transfers-grid">
            {amountTransfers.map((transfer, index) => (
              <div key={index} className="transfer-card">
                <div className="transfer-amount">${transfer.amount}</div>
                <div className="transfer-label">{transfer.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;