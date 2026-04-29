import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard({ user }) {
  const totalBalance = user.accounts.reduce((sum, acc) => sum + acc.balance, 0);

  const recentTransactions = [
    { id: 1, date: '2024-04-25', description: 'Grocery Store', amount: -125.50, type: 'debit' },
    { id: 2, date: '2024-04-24', description: 'Salary Deposit', amount: 3500.00, type: 'credit' },
    { id: 3, date: '2024-04-23', description: 'Electric Bill', amount: -89.99, type: 'debit' },
    { id: 4, date: '2024-04-22', description: 'Online Purchase', amount: -45.00, type: 'debit' }
  ];

  return (
    <div className="dashboard">
      <h1>Welcome, {user.name}</h1>
      
      <div className="dashboard-grid">
        <div className="card account-summary">
          <h3>Total Balance</h3>
          <p className="balance-amount">${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>

        <div className="card quick-actions">
          <h3>Quick Actions</h3>
          <div className="action-buttons">
            <Link to="/transfer" className="action-btn">Transfer Money</Link>
            <Link to="/billpay" className="action-btn">Pay Bills</Link>
            <Link to="/accounts" className="action-btn">View Accounts</Link>
          </div>
        </div>
      </div>

      <div className="card recent-transactions">
        <h3>Recent Transactions</h3>
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {recentTransactions.map(tx => (
              <tr key={tx.id}>
                <td>{tx.date}</td>
                <td>{tx.description}</td>
                <td className={tx.type === 'credit' ? 'credit' : 'debit'}>
                  {tx.type === 'credit' ? '+' : ''}${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;