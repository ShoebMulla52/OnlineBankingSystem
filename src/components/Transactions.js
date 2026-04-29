import React, { useState } from 'react';
import './Transactions.css';

function Transactions({ user }) {
  const [filter, setFilter] = useState('all');

  const allTransactions = [
    { id: 1, date: '2024-04-25', description: 'Grocery Store', category: 'Shopping', account: 'Checking', amount: -125.50, type: 'debit' },
    { id: 2, date: '2024-04-24', description: 'Salary Deposit', category: 'Income', account: 'Checking', amount: 3500.00, type: 'credit' },
    { id: 3, date: '2024-04-23', description: 'Electric Bill', category: 'Utilities', account: 'Checking', amount: -89.99, type: 'debit' },
    { id: 4, date: '2024-04-22', description: 'Online Purchase', category: 'Shopping', account: 'Checking', amount: -45.00, type: 'debit' },
    { id: 5, date: '2024-04-21', description: 'ATM Withdrawal', category: 'Cash', account: 'Checking', amount: -200.00, type: 'debit' },
    { id: 6, date: '2024-04-20', description: 'Transfer from Savings', category: 'Transfer', account: 'Checking', amount: 500.00, type: 'credit' },
    { id: 7, date: '2024-04-19', description: 'Restaurant', category: 'Dining', account: 'Checking', amount: -67.89, type: 'debit' },
    { id: 8, date: '2024-04-18', description: 'Internet Bill', category: 'Utilities', account: 'Checking', amount: -79.99, type: 'debit' }
  ];

  const filteredTransactions = filter === 'all' 
    ? allTransactions 
    : allTransactions.filter(tx => tx.type === filter);

  return (
    <div className="transactions-page">
      <h1>Transaction History</h1>
      
      <div className="filter-bar">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={`filter-btn ${filter === 'credit' ? 'active' : ''}`}
          onClick={() => setFilter('credit')}
        >
          Credits
        </button>
        <button 
          className={`filter-btn ${filter === 'debit' ? 'active' : ''}`}
          onClick={() => setFilter('debit')}
        >
          Debits
        </button>
      </div>

      <div className="transactions-list">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Account</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map(tx => (
              <tr key={tx.id}>
                <td>{tx.date}</td>
                <td>{tx.description}</td>
                <td>{tx.category}</td>
                <td>{tx.account}</td>
                <td className={tx.type === 'credit' ? 'credit' : 'debit'}>
                  {tx.type === 'credit' ? '+' : ''}${Math.abs(tx.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Transactions;