import React, { useState } from 'react';
import '../styles/TransactionsPage.css';

const TransactionsPage = () => {
  const [filter, setFilter] = useState('all');

  // Mock transaction data
  const transactions = [
    { id: 1, name: 'Amazon Prime', amount: 43.9, type: 'income', date: '2025-09-26', category: 'Subscription' },
    { id: 2, name: 'Netflix', amount: 70.2, type: 'income', date: '2025-09-25', category: 'Entertainment' },
    { id: 3, name: 'Uber Ride', amount: 15.0, type: 'expense', date: '2025-09-24', category: 'Transport' },
    { id: 4, name: 'Grocery Store', amount: 156.0, type: 'expense', date: '2025-09-24', category: 'Food' },
    { id: 5, name: 'Salary Deposit', amount: 3000.0, type: 'income', date: '2025-09-23', category: 'Salary' },
    { id: 6, name: 'Electric Bill', amount: 85.0, type: 'expense', date: '2025-09-22', category: 'Utilities' }
  ];

  const filteredTransactions = transactions.filter(transaction => {
    if (filter === 'income') return transaction.type === 'income';
    if (filter === 'expense') return transaction.type === 'expense';
    return true;
  });

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="transactions-page">
      <div className="transactions-header">
        <h1>Transactions</h1>
        <div className="transaction-summary">
          <div className="summary-card income">
            <h3>Total Income</h3>
            <p>${totalIncome.toFixed(2)}</p>
          </div>
          <div className="summary-card expense">
            <h3>Total Expenses</h3>
            <p>${totalExpense.toFixed(2)}</p>
          </div>
          <div className="summary-card balance">
            <h3>Net Balance</h3>
            <p>${(totalIncome - totalExpense).toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="transactions-controls">
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'income' ? 'active' : ''}`}
            onClick={() => setFilter('income')}
          >
            Income
          </button>
          <button 
            className={`filter-btn ${filter === 'expense' ? 'active' : ''}`}
            onClick={() => setFilter('expense')}
          >
            Expenses
          </button>
        </div>
        <button className="add-transaction-btn">
          + Add Transaction
        </button>
      </div>

      <div className="transactions-list">
        <div className="transactions-list-header">
          <span>Date</span>
          <span>Name</span>
          <span>Category</span>
          <span>Amount</span>
        </div>
        {filteredTransactions.map(transaction => (
          <div key={transaction.id} className="transaction-item">
            <span className="transaction-date">{transaction.date}</span>
            <span className="transaction-name">{transaction.name}</span>
            <span className="transaction-category">{transaction.category}</span>
            <span className={`transaction-amount ${transaction.type}`}>
              {transaction.type === 'expense' ? '-' : '+'}
              ${transaction.amount.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionsPage;