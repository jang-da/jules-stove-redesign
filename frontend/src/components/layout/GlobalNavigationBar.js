import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './GlobalNavigationBar.css';

const GlobalNavigationBar = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);

  const authLinks = (
    <>
      <span>Hello, {user && user.nickname}</span>
      <Link to="/my-page">My Page</Link>
      <button onClick={logout} className="gnb-logout-btn">
        Logout
      </button>
    </>
  );

  const guestLinks = (
    <>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </>
  );

  return (
    <nav className="gnb">
      <div className="gnb-container">
        <Link to="/" className="gnb-brand">
          Stove
        </Link>
        <div className="gnb-links">{isAuthenticated ? authLinks : guestLinks}</div>
      </div>
    </nav>
  );
};

export default GlobalNavigationBar;
