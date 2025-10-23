// src/pages/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = ({ setToken }) => {
  const [email, setEmail] = useState('');  // <-- Cambiado de username a email
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:4000/api/login', {
        email,  // <-- Ahora envía email en lugar de username
        password,
      });
      const { token } = response.data;
      localStorage.setItem('token', token);
      setToken(token);
      navigate('/mapa');
    } catch (err) {
      setError('Correo o contraseña incorrectos');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h2>Hola.</h2>
          <p>Bienvenido</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"  // <-- Cambiado a type="email" para validación
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="error-message">{error}</p>}
          <div className="login-actions">
            <a href="#forgot" className="forgot-password">Forget password?</a>
          </div>
          <button type="submit" className="login-button">
            Iniciar sesión
          </button>
          <button
            type="button"
            className="return-button"
            onClick={() => navigate('/')}
          >
            Regresar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
