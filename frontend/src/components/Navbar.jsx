import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const username = (typeof window !== 'undefined' && localStorage.getItem('userName')) || 'User';

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');
      await fetch('http://localhost:8080/api/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
          'Content-Type': 'application/json',
        }
      });
    } catch (e) {
      // ignore network errors; proceed to clear client state
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('userRole');
      localStorage.removeItem('userName');
      localStorage.removeItem('userEmail');
      navigate('/login');
    }
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-brand">
        <h1>BudgetWise</h1>
      </div>
      <div className="navbar-menu">
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/profile" className="nav-link">Profile</Link>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
      <div className="navbar-profile">
        <div className="profile-avatar">
          {username.charAt(0).toUpperCase()}
        </div>
        <span className="profile-name">{username}</span>
      </div>
    </nav>
  );
};

export default Navbar;