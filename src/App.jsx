import React, { useState } from 'react';
import './App.css';
import Header from './components/Headers';
import TopKids from './components/TopKids';
import UserInfo from './components/UserInfo';
import WeeklySummary from './components/WeeklySummary';
import Login from './components/Login';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <div className="app">
      <Header 
        isLoggedIn={isLoggedIn} 
        user={user} 
        onLogout={handleLogout} 
        setShowLogin={setShowLogin}
      />
      
      {isLoggedIn ? (
        <div className="main-grid">
          <div className="left-column">
            <TopKids />
          </div>
          <div className="right-column">
            <UserInfo />
            <WeeklySummary />
          </div>
        </div>
      ) : (
        <div className="welcome-screen">
          <h1>Welcome to Aulify</h1>
          <p>Please log in to access your dashboard</p>
          <button className="welcome-login-btn" onClick={() => setShowLogin(true)}>
            Log In
          </button>
        </div>
      )}
      
      {showLogin && (
        <Login onLogin={handleLogin} setShowLogin={setShowLogin} />
      )}
    </div>
  );
}

export default App;