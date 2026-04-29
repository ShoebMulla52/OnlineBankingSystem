import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/dashboard">Online Banking</Link>
      </div>
      <div className="navbar-menu">
        <Link to="/dashboard" className="navbar-item">Dashboard</Link>
        <Link to="/accounts" className="navbar-item">Accounts</Link>
        <Link to="/transactions" className="navbar-item">Transactions</Link>
        <Link to="/transfer" className="navbar-item">Transfer</Link>
        <Link to="/billpay" className="navbar-item">Bill Pay</Link>
        <Link to="/profile" className="navbar-item">Profile</Link>
        <button onClick={onLogout} className="navbar-item logout-btn">Logout</button>
      </div>
      <div className="navbar-user">
        Welcome, {user.name}
      </div>
    </nav>
  );
}

export default Navbar;