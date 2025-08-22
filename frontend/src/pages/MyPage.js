import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const MyPage = () => {
  const { user, isAuthenticated, loading } = useContext(AuthContext);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <h2>My Page</h2>
      {user ? (
        <>
          <div>
            <strong>Nickname:</strong> {user.nickname}
          </div>
          <div>
            <strong>Email:</strong> {user.email}
          </div>
        </>
      ) : (
        <p>Could not load user information.</p>
      )}
    </div>
  );
};

export default MyPage;
