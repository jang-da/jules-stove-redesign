import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GlobalNavigationBar from './components/layout/GlobalNavigationBar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MyPage from './pages/MyPage';
import PrivateRoute from './components/routing/PrivateRoute';

function App() {
  return (
    <Router>
      <GlobalNavigationBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {/* Protected Route */}
          <Route path="/my-page" element={<PrivateRoute />}>
            <Route path="" element={<MyPage />} />
          </Route>
        </Routes>
      </main>
    </Router>
  );
}

export default App;
