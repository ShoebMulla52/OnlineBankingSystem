import React from 'react';
import './Accounts.css';

function Accounts({ user }) {
  const totalBalance = user.accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="accounts-page">
      <h1>My Accounts</h1>
      
      <div className="total-balance-card">
        <h3>Total Balance</h3>
        <p className="balance-amount">${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
      </div>

      <div className="accounts-grid">
        {user.accounts.map(account => (
          <div key={account.id} className="account-card">
            <div className="account-header">
              <h3>{account.type} Account</h3>
              <span className="account-number">{account.id}</span>
            </div>
            <p className="account-balance">${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
            <div className="account-actions">
              <button className="btn-secondary">View Statement</button>
              <button className="btn-secondary">Download</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Accounts;