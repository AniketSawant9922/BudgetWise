import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ProfileCard.css';

const ProfileCard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    const fetchMe = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
          }
        });
        if (res.status === 401) {
          navigate('/login');
          return;
        }
        const data = await res.json();
        setUser({
          name: data.name,
          email: data.email,
          role: data.role,
          createdAt: data.createdAt,
        });
      } catch (e) {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchMe();
  }, [navigate]);

  const formatMemberSince = (createdAt) => {
    if (!createdAt) return '';
    const date = new Date(createdAt);
    return date.toLocaleString(undefined, { month: 'long', year: 'numeric' });
  };

  if (loading) return <div className="profile-page"><div className="profile-card">Loading...</div></div>;
  if (error) return <div className="profile-page"><div className="profile-card">{error}</div></div>;
  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.name?.charAt(0)?.toUpperCase()}
          </div>
          <h2 className="profile-name">{user.name}</h2>
          <span className="profile-role">{user.role}</span>
        </div>

        <div className="profile-info">
          <div className="info-group">
            <label>Email</label>
            <p>{user.email}</p>
          </div>
          
          <div className="info-group">
            <label>Member Since</label>
            <p>{formatMemberSince(user.createdAt)}</p>
          </div>

          {user.totalTransactions != null && user.totalSavings != null && (
            <div className="profile-stats">
              <div className="stat-card">
                <span className="stat-value">{user.totalTransactions}</span>
                <span className="stat-label">Total Transactions</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">${user.totalSavings.toFixed(2)}</span>
                <span className="stat-label">Total Savings</span>
              </div>
            </div>
          )}
        </div>

        <div className="profile-actions">
          <button className="edit-profile-btn">
            Edit Profile
          </button>
          <button className="change-password-btn">
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;