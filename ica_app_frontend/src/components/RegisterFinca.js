// src/components/RegisterFinca.js
import React, { useState, useEffect } from 'react'; // <-- Agrega useEffect
import axios from 'axios';
import './RegisterFincas.css';

const RegisterFinca = ({ onClose, onFincaRegistered, ubicacion, onSelectLocation }) => { // <-- Recibe ubicacion como prop
  const [nombre, setNombre] = useState('');
  const [propietario, setPropietario] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [departamento, setDepartamento] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Actualiza la ubicación si cambia desde el mapa
  useEffect(() => {
    if (ubicacion) {
      console.log("Ubicación actualizada:", ubicacion);
    }
  }, [ubicacion]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre || !propietario || !ubicacion) {
      setError('Por favor, completa los campos obligatorios y selecciona una ubicación en el mapa.');
      return;
    }

    // Valida que las coordenadas sean números válidos
    if (isNaN(ubicacion.lat) || isNaN(ubicacion.lng)) {
      setError('La ubicación seleccionada no es válida.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:4000/api/fincas',
        {
          nombre,
          propietario,
          municipio,
          departamento,
          ubicacion: {
            type: 'Point',
            coordinates: [ubicacion.lng, ubicacion.lat] // Formato GeoJSON para el backend
          }
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess('¡Finca registrada exitosamente!');
      onFincaRegistered(response.data);
      // Limpiar formulario
      setNombre('');
      setPropietario('');
      setMunicipio('');
      setDepartamento('');
    } catch (err) {
      setError(err.response?.data?.error || 'Error registrando finca');
    }
  };

  return (
    <div className="finca-modal">
      <div className="finca-card">
        <h3>Registrar Nueva Finca</h3>
        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}
        <p className="instructions">
        <strong>Instrucciones:</strong><br />
        1. Haz clic en el botón "Cancelar Selección" para activar el mapa.<br />
        2. Selecciona la ubicación en el mapa.<br />
        3. Completa el formulario y guarda.
      </p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Nombre de la Finca *</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Propietario *</label>
            <input
              type="text"
              value={propietario}
              onChange={(e) => setPropietario(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Municipio</label>
            <input
              type="text"
              value={municipio}
              onChange={(e) => setMunicipio(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Departamento</label>
            <input
              type="text"
              value={departamento}
              onChange={(e) => setDepartamento(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Ubicación (lat, lng):</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={ubicacion ? `${ubicacion.lat}, ${ubicacion.lng}` : 'No seleccionada'}
                readOnly
                style={{
                  flex: 1,
                  backgroundColor: ubicacion ? '#e6ffe6' : '#ffebee'
                }}
              />
              <button
                type="button"
                onClick={onSelectLocation}
                style={{
                  padding: '0.5rem',
                  backgroundColor: '#2196F3',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Seleccionar en Mapa
              </button>
            </div>
          </div>
          <div className="button-group">
            <button type="button" onClick={onClose}>Cancelar</button>
            <button type="submit" disabled={!ubicacion}>Registrar Finca</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterFinca;
