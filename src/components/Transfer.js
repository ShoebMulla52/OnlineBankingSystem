import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Transfer.css';

function Transfer({ user }) {
  const [formData, setFormData] = useState({
    fromAccount: '',
    toAccount: '',
    amount: '',
    description: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.fromAccount || !formData.toAccount || !formData.amount) {
      setError('Please fill in all required fields');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    // Simulated transfer
    setSuccess(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  if (success) {
    return (
      <div className="transfer-page">
        <div className="success-message">
          <h2>Transfer Successful!</h2>
          <p>Your transfer has been processed.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transfer-page">
      <h1>Transfer Money</h1>
      
      <div className="transfer-form-card">
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label>From Account</label>
            <select name="fromAccount" value={formData.fromAccount} onChange={handleChange}>
              <option value="">Select account</option>
              {user.accounts.map(acc => (
                <option key={acc.id} value={acc.id}>{acc.type} - {acc.id} (${acc.balance.toLocaleString()})</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>To Account Number</label>
            <input
              type="text"
              name="toAccount"
              value={formData.toAccount}
              onChange={handleChange}
              placeholder="Enter recipient's account number"
            />
          </div>

          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              min="0"
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label>Description (Optional)</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter description"
            />
          </div>

          <button type="submit" className="btn-primary">Transfer</button>
        </form>
      </div>
    </div>
  );
}

export default Transfer;