// src/pages/Profile.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { profile } from '../features/Auth/authSlice';
import { useNavigate } from 'react-router-dom';
import { logout } from '../features/Auth/authSlice';
import avatarIcon from '../assets/icon.png';

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { Userprofile, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!Userprofile && !loading && !error) {
      dispatch(profile());
    }
  }, [dispatch, Userprofile, loading, error]);



  function handleLogout() {
    dispatch(logout());
    setTimeout(() => navigate('/login'), 200);
  }


  if (loading) return <div className="loading">Loading profile...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!Userprofile) return <div>No user data found.</div>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img src={avatarIcon} alt="Profile" className="profile-avatar" />
        <h2>{Userprofile?.name}</h2>
      </div>

      <div className="profile-card">
        <div className="profile-row">
          <span className="label">Email:</span>
          <span className="value">{Userprofile?.email}</span>
        </div>
        <div className="profile-row">
          <span className="label">Phone Number:</span>
          <span className="value">{Userprofile?.phone_number || '-'}</span>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <span>Joined</span><br></br>
          <strong>{new Date(Userprofile?.created_at).toLocaleDateString()}</strong>
        </div>
        <div className="stat-card">
          <span>Transactions</span><br></br>
          <strong>{Userprofile?.transactionsCount || 0}</strong>
        </div>
        <div className="stat-card">
          <span>Profile Complete</span><br></br>
          <strong>{Userprofile?.profileComplete || '75%'}</strong>
        </div>
      </div>

      <div className="profile-actions">
        <button className="btn-primary">Edit Profile</button>
        <button className="btn-secondary">Change Password</button>
        <button onClick={handleLogout} className="btn-logout">
          Log Out
        </button>
      </div>
    </div>
  );
}

export default Profile;
