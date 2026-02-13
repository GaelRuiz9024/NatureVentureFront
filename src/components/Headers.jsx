import React from 'react';
import './styles/Headers.css';
import logo from '../assets/logo.jpg';
import { FaArrowRightFromBracket, FaUser, FaRightToBracket } from 'react-icons/fa6';

const Header = ({ isLoggedIn, user, onLogout, setShowLogin }) => {
  return (
    <header className="header">
      <div className="logo-container">
        <img src={logo} alt="Aulify logo" className="logo" />
      </div>
      
      <div className="user-status">
        {isLoggedIn && user && (
          <div className="user-greeting">
            <span>Hello, {user.gamertag}!</span>
          </div>
        )}
      </div>
      
      <div className="icons">
        {isLoggedIn ? (
          <>
            <FaArrowRightFromBracket 
              className="icon" 
              onClick={onLogout} 
              title="Log out"
            />
            <FaUser className="icon" title="Profile" />
          </>
        ) : (
          <FaRightToBracket 
            className="icon login-icon" 
            onClick={() => setShowLogin(true)}
            title="Log in" 
          />
        )}
      </div>
    </header>
  );
};

export default Header;