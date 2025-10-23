// src/components/RegisterForm.js
import React, { useState } from 'react';
import axios from 'axios';
import './RegisterForm.css';

const RegisterForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rol: 'usuario',
    correo: '',
    cedula: '',
    telefono: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Enviando datos:", formData); // Log para depuración
      const token = localStorage.getItem('token');
      const res = await axios.post(
        'http://localhost:4000/api/register',
        formData, // Envía todos los campos del formulario
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Respuesta del backend:", res.data); // Log para depuración
      setSuccess(`Usuario "${formData.username}" registrado exitosamente.`);
      // Limpiar el formulario
      setFormData({
        username: '',
        password: '',
        rol: 'usuario',
        correo: '',
        cedula: '',
        telefono: '',
      });
    } catch (err) {
      console.error("Error en frontend:", err.response?.data || err.message);
      setError(err.response?.data?.error || 'Error registrando usuario');
    }
  };

  return (
    <div className="register-modal">
      <div className="register-card">
        <h3>Registrar Nuevo Usuario</h3>
        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Usuario</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Contraseña</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Correo Electrónico</label>
            <input
              type="email"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Cédula</label>
            <input
              type="text"
              name="cedula"
              value={formData.cedula}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Teléfono</label>
            <input
              type="text"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Rol</label>
            <select
              name="rol"
              value={formData.rol}
              onChange={handleChange}
            >
              <option value="usuario">Usuario</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
          <div className="button-group">
            <button type="button" onClick={onClose}>Cancelar</button>
            <button type="submit">Registrar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
