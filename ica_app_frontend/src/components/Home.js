// src/components/Home.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css'; // Estilos personalizados

const Home = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  return (
    <div className="home-container">
      {/* Header con título */}
      <header className="home-header">
        <h1>SIGAC - Sistema de Información y Geolocalización Avícola Colaborativa</h1>
      </header>

      {/* Sección principal con imágenes */}
      <main className="home-main">
        <div className="home-images">
          
          <img src={require('../assets/54edfbe1-dc31-4336-b5d4-ad5b19585f7d.png')} alt="Avicultura 2" className="home-image" />
          <img src={require('../assets/8b186406-8d3d-4e85-b833-886c4d080e85.png')} alt="Avicultura 2" className="home-image" />
          <img src={require('../assets/d00e5735-32fe-4ebc-9e3e-eadd050d160b.png')} alt="Avicultura 2" className="home-image" />
        </div>
        
        {/* Botón de iniciar sesión */}
        <button onClick={handleLoginClick} className="login-button">
          Iniciar sesión
        </button>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-logo">
          <span role="img" aria-label="marker">📍</span> SIGAC
        </div>
        <div className="footer-links">
          <a href="#about">About us</a>
          <a href="#contact">Contact us</a>
        </div>
        <div className="footer-legal">
          © 2025 SIGAC. All rights reserved. |
          <a href="#privacy">Privacy</a> |
          <a href="#terms">Terms</a> |
          <a href="#sitemap">Sitemap</a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
