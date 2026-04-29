import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { useNavigate } from 'react-router-dom';
import './BillPay.css';

function BillPay({ user }) {
  const [bills, setBills] = useState([
    { id: 1, name: 'Electric Company', amount: 125.50, dueDate: '2024-05-01', status: 'unpaid' },
    { id: 2, name: 'Water Department', amount: 45.00, dueDate: '2024-05-05', status: 'unpaid' },
    { id: 3, name: 'Internet Provider', amount: 79.99, dueDate: '2024-05-10', status: 'unpaid' },
    { id: 4, name: 'Phone Bill', amount: 65.00, dueDate: '2024-05-15', status: 'unpaid' }
  ]);

  const [selectedBill, setSelectedBill] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handlePayBill = (bill) => {
    setSelectedBill(bill);
    setShowModal(true);
  };

  const confirmPayment = () => {
    setBills(bills.map(bill => 
      bill.id === selectedBill.id ? { ...bill, status: 'paid' } : bill
    ));
    setShowModal(false);
    setSelectedBill(null);
  };

  return (
    <div className="billpay-page">
      <h1>Pay Bills</h1>
      
      <div className="bills-list">
        {bills.map(bill => (
          <div key={bill.id} className="bill-card">
            <div className="bill-info">
              <h3>{bill.name}</h3>
              <p className="due-date">Due: {bill.dueDate}</p>
            </div>
            <div className="bill-amount">
              <p className="amount">${bill.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              <span className={`status ${bill.status}`}>{bill.status}</span>
            </div>
            <button 
              className="btn-pay"
              onClick={() => handlePayBill(bill)}
              disabled={bill.status === 'paid'}
            >
              {bill.status === 'paid' ? 'Paid' : 'Pay Now'}
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Confirm Payment</h2>
            <p>Pay ${selectedBill.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} to {selectedBill.name}?</p>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={confirmPayment}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BillPay;