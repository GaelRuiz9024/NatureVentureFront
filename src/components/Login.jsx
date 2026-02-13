import React, { useState } from 'react';
import './styles/Login.css';
import logo from '../assets/logo.jpg';
import { FaUser, FaLock, FaArrowRight } from 'react-icons/fa6';
import axios from 'axios';

const Login = ({ onLogin, setShowLogin }) => {
  const [gamertag, setGamertag] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!gamertag || !email) {
      setError('Por favor ingresa Gamertag y Email');
      return;
    }

    try {
      const response = await axios.post('https://t7nkopxbh6.execute-api.us-east-1.amazonaws.com/login', {
        gamertag,
        email
      });

      const { token, usuario } = response.data;

      if (token && usuario) {
        // Guardar en localStorage
        localStorage.setItem('Token', token);
        localStorage.setItem('userId', usuario.id);
        localStorage.setItem('gamertag', usuario.gamertag); // gamertag del usuario
        localStorage.setItem('dinero', usuario.dinero);

        // Llamamos a onLogin pasándole el usuario
        onLogin({
          id: usuario.id,
          gamertag: usuario.gamertag,
          dinero: usuario.dinero,
          nivel: usuario.nivel
        });

        setShowLogin(false);
      } else {
        setError('Error en la autenticación');
      }
    } catch (err) {
      console.error(err);
      setError('Usuario o email incorrectos');
    }
  };

  return (
    <div className="login-overlay">
      <div className="login-container">
        <div className="login-header">
          <img src={logo} alt="Aulify logo" className="login-logo" />
        </div>

        <h2 className="login-title">Welcome Back!</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <div className="input-icon"><FaUser /></div>
            <input
              type="text"
              placeholder="Gamertag"
              value={gamertag}
              onChange={(e) => setGamertag(e.target.value)}
            />
          </div>

          <div className="input-group">
            <div className="input-icon"><FaLock /></div>
            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button className="login-button" type="submit">
            <span>Login</span>
            <FaArrowRight />
          </button>
        </form>

 
      </div>
    </div>
  );
};

export default Login;
