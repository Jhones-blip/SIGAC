// src/components/MapaFincas.js
import React, { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMapEvents, Marker} from 'react-leaflet';
import axios from 'axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import './MapaFincas.css';
import RegisterForm from './RegisterForm';
import RegistroProduccion from './RegistroProduccion';



const MapaFincas = () => {
  // Estados existentes
  const [fincas, setFincas] = useState([]);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [newFincaLocation, setNewFincaLocation] = useState(null);
  const [selectingLocation, setSelectingLocation] = useState(false);
  const [activeTab, setActiveTab] = useState('mapa');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const mapRef = useRef(null);
  const [showRegistroProduccion, setShowRegistroProduccion] = useState(false);
  const [selectedFincaId, setSelectedFincaId] = useState(null);

  // Estado para el formulario de registro de finca
  const [fincaData, setFincaData] = useState({
    nombreFinca: '',
    nombrePropietario: '',
    municipio: '',
    veredas: '',
    telefono: '',
    correo: '',
    tamanoProduccion: '',
    numGalpones: '',
    antiguedadFinca: '',
    antiguedadProduccion: '',
    tipoProduccion: '',
    numTotalGallinas: '',
    registroPOES: false,
    cuadroVacunacion: false,
    medidasSanitarias: false,
    ubicacion: null,
  });

  const veredasCalarca = [
  'Barragán', 'Bohemia', 'Calle Larga', 'Buenos Aires Alto', 'El Cairo',
  'Buenos Aires Bajo', 'La Cabaña', 'Chagualá', 'La Española', 'El Castillo',
  'Playa Rica', 'El Cebollal', 'Río Verde', 'El Crucero', 'Travesías',
  'La Bella', 'Alto del Oso', 'La Estrella', 'El Calabazo', 'La Floresta',
  'El Pénsil', 'La Granja', 'Guayaquil', 'La Primavera', 'Quebrada Negra',
  'Las Auras', 'Vista Hermosa', 'Planadas', 'La Virginia', 'Potosí',
  'La Paloma', 'Pradera Baja', 'Santodomingo Alto', 'Puerto Rico',
  'Las Palmas', 'San Rafael', 'La Rochela', 'Pradera Alta', 'Aguacatal',
  'Santodomingo'
];


  const [veredass, setveredass] = useState([]);

  // Cargar usuario y fincas
  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    try {
      setUser(jwtDecode(token));
      fetchFincas();
    } catch (err) {
      localStorage.removeItem('token');
      navigate('/login');
    }
  }, [navigate, token]);

  // Función para cargar fincas
  const fetchFincas = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/fincas', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFincas(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  };

  // Manejador de clics en el mapa
  const MapEvents = () => {
    useMapEvents({
      click(e) {
        if (selectingLocation && activeTab === 'registro-finca') {
          setFincaData({ ...fincaData, ubicacion: e.latlng });
          setSelectingLocation(false);
        }
      }
    });
    
    return null;
  };

  // Manejador para cambiar municipio
  const handlemunicipioChange = (e) => {
  const municipioSeleccionado = e.target.value;
  // Si el municipio es Calarcá, cargamos sus veredas
  if (municipioSeleccionado === 'Calarcá') {
    setveredass(veredasCalarca);
  } else {
    setveredass([]);
  }
  setFincaData({ ...fincaData, municipio: municipioSeleccionado, veredas: '' });
};


  // Manejador para cambios en el formulario
  const handleFincaDataChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFincaData({
      ...fincaData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // Manejador para enviar el formulario
  const handleSubmitFinca = async (e) => {
  e.preventDefault();
  try {
    console.log("Datos a enviar:", {
      nombreFinca: fincaData.nombreFinca,
      nombrePropietario: fincaData.nombrePropietario,
      municipio: fincaData.municipio,
      veredas: fincaData.veredas,
      telefono: fincaData.telefono,
      correo: fincaData.correo,
      tamanoProduccion: fincaData.tamanoProduccion,
      numGalpones: fincaData.numGalpones,
      antiguedadFinca: fincaData.antiguedadFinca,
      antiguedadProduccion: fincaData.antiguedadProduccion,
      tipoProduccion: fincaData.tipoProduccion,
      numTotalGallinas: fincaData.numTotalGallinas,
      registroPOES: fincaData.registroPOES,
      cuadroVacunacion: fincaData.cuadroVacunacion,
      medidasSanitarias: fincaData.medidasSanitarias,
      ubicacion: {
        coordinates: [
          fincaData.ubicacion.lng,
          fincaData.ubicacion.lat
        ]
      }
    });

    const token = localStorage.getItem('token');
    const response = await axios.post(
      'http://localhost:4000/api/fincas',
      {
        nombreFinca: fincaData.nombreFinca,
        nombrePropietario: fincaData.nombrePropietario,
        municipio: fincaData.municipio,
        veredas: fincaData.veredas,
        telefono: fincaData.telefono,
        correo: fincaData.correo,
        tamanoProduccion: fincaData.tamanoProduccion,
        numGalpones: fincaData.numGalpones,
        antiguedadFinca: fincaData.antiguedadFinca,
        antiguedadProduccion: fincaData.antiguedadProduccion,
        tipoProduccion: fincaData.tipoProduccion,
        numTotalGallinas: fincaData.numTotalGallinas,
        registroPOES: fincaData.registroPOES,
        cuadroVacunacion: fincaData.cuadroVacunacion,
        medidasSanitarias: fincaData.medidasSanitarias,
        ubicacion: {
          coordinates: [
            fincaData.ubicacion.lng,
            fincaData.ubicacion.lat
          ]
        }
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    console.log("Respuesta del backend:", response.data);
    alert("Finca registrada exitosamente");
  } catch (err) {
    console.error("Error al registrar finca:", err.response?.data || err.message);
    alert(`Error al registrar finca: ${err.response?.data?.error || err.message}`);
  }
};


  // Cerrar sesión
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!user) return <div>Cargando...</div>;

  const chickenIcon = new L.Icon({
  iconUrl: require('../assets/chicken-icon.png'),
  iconSize: [40, 40],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
  });

  //funcion eliminar finca
  const handleDeleteFinca = async (fincaId) => {
  if (window.confirm("¿Estás seguro de que quieres eliminar esta finca?")) {
    try {
      console.log("Enviando solicitud para eliminar finca con ID:", fincaId); // Log para depuración
      const response = await axios.delete(`http://localhost:4000/api/fincas/${fincaId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log("Respuesta del backend:", response.data); // Log para depuración
      alert("Finca eliminada exitosamente");
      fetchFincas(); // Refresca la lista de fincas
    } catch (err) {
      console.error("Error al eliminar finca:", err.response?.data || err.message);
      alert(`Error al eliminar finca: ${err.response?.data?.error || err.message}`);
    }
  }
};


// Función para redirigir a actualizar finca
const handleUpdateFinca = (fincaId) => {
  
  alert(`Actualizar finca con ID: ${fincaId}`);
  
};


//funcion para agregar produccion a una finca
const handleRegistroProduccion = (fincaId) => {
  alert(`Registro de producción para la finca con ID: ${fincaId}`);
  setSelectedFincaId(fincaId);
  setShowRegistroProduccion(true);
};



  return (
    <div className="map-container-with-sidebar">
      {/* Menú lateral */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>SIGAC</h2>
          <button onClick={handleLogout} className="logout-button">
            Cerrar Sesión
          </button>
        </div>
        <div className="sidebar-tabs">
          <button
            className={`tab-button ${activeTab === 'mapa' ? 'active' : ''}`}
            onClick={() => setActiveTab('mapa')}
          >
            Mapa
          </button>
          {user.rol === 'admin' && (
            <>
              <button
                className={`tab-button ${activeTab === 'registro-finca' ? 'active' : ''}`}
                onClick={() => setActiveTab('registro-finca')}
              >
                Registro finca
              </button>
              <button
                className={`tab-button ${activeTab === 'registro-produccion' ? 'active' : ''}`}
                onClick={() => setActiveTab('registro-produccion')}
              >
                Registro de Producción
              </button>
              <button
                className={`tab-button ${activeTab === 'registro-aves' ? 'active' : ''}`}
                onClick={() => setActiveTab('registro-aves')}
              >
                Registro de Aves
              </button>
              <button
                className="tab-button"
                onClick={() => setShowRegisterForm(true)}
              >
                Registro de Usuarios
              </button>
            </>
          )}
        </div>
      </div>
        
      {/* Contenido principal */}
      <div className="main-content">
        <MapContainer
          center={[4.525, -75.63]}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
          ref={mapRef}
        >
          <MapEvents />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {fincas.map(f => (
              <Marker
              key={f.id}
              position={[parseFloat(f.lat), parseFloat(f.lng)]}
              icon={chickenIcon}
            >
              <Popup>
      <div style={{ minWidth: '200px' }}>
        <strong>{f.nombre}</strong><br />
        Propietario: {f.propietario || 'No especificado'}<br />
        Producción: {f.tipo_produccion || 'No especificado'}<br />
        Número de aves: {f.num_total_gallinas || 'No especificado'}<br />

        {/* Botones solo para administradores */}
        {user.rol === 'admin' && (
          <div style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
            <button
              onClick={() => handleUpdateFinca(f.id)}
              style={{
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Actualizar
            </button>
            <button
              onClick={() => handleDeleteFinca(f.id)}
              style={{
                backgroundColor: '#f44336',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Eliminar
            </button>
            <button
          onClick={() => handleRegistroProduccion(f.id)}
          style={{
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Registro de Producción
        </button>
          </div>
        )}
      </div>
    </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Formulario de registro de finca */}
        {activeTab === 'registro-finca' && (
          <div className="register-panel">
            <h3>Registro finca</h3>
            <form onSubmit={handleSubmitFinca} className="finca-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre finca</label>
                  <input
                    type="text"
                    name="nombreFinca"
                    value={fincaData.nombreFinca}
                    onChange={handleFincaDataChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Nombre propietario</label>
                  <input
                    type="text"
                    name="nombrePropietario"
                    value={fincaData.nombrePropietario}
                    onChange={handleFincaDataChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Municipio</label>
                  <select
                    name="municipio"
                    value={fincaData.municipio}
                    onChange={handlemunicipioChange}
                    required
                  >
                    <option value="">Selecciona...</option>
                    <option value="Calarcá">Calarcá</option> {/* Solo Calarcá */}
                  </select>
                </div>
                <div className="form-group">
                  <label>Vereda</label>
                  <select
                    name="veredas"
                    value={fincaData.veredas}
                    onChange={handleFincaDataChange}
                    required
                    disabled={!fincaData.municipio}
                  >
                    <option value="">Selecciona...</option>
                    {veredass.map((vereda) => (
                      <option key={vereda} value={vereda}>
                        {vereda}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    name="telefono"
                    value={fincaData.telefono}
                    onChange={handleFincaDataChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Correo</label>
                  <input
                    type="email"
                    name="correo"
                    value={fincaData.correo}
                    onChange={handleFincaDataChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Tamaño producción (Hectáreas)</label>
                  <input
                    type="number"
                    name="tamanoProduccion"
                    value={fincaData.tamanoProduccion}
                    onChange={handleFincaDataChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Número de galpones</label>
                  <input
                    type="number"
                    name="numGalpones"
                    value={fincaData.numGalpones}
                    onChange={handleFincaDataChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Antigüedad finca</label>
                  <input
                    type="text"
                    name="antiguedadFinca"
                    value={fincaData.antiguedadFinca}
                    onChange={handleFincaDataChange}
                    placeholder="Ej: 5 años"
                  />
                </div>
                <div className="form-group">
                  <label>Antigüedad producción</label>
                  <input
                    type="text"
                    name="antiguedadProduccion"
                    value={fincaData.antiguedadProduccion}
                    onChange={handleFincaDataChange}
                    placeholder="Ej: 3 años"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Tipo de producción</label>
                  <select
                    name="tipoProduccion"
                    value={fincaData.tipoProduccion}
                    onChange={handleFincaDataChange}
                    required
                  >
                    <option value="">Selecciona...</option>
                    <option value="postura">Postura</option>
                    <option value="engorde">Engorde</option>
                    <option value="reproductoras">Reproductoras</option>
                    <option value="traspatio">Traspatio</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Número total gallinas</label>
                  <input
                    type="number"
                    name="numTotalGallinas"
                    value={fincaData.numTotalGallinas}
                    onChange={handleFincaDataChange}
                    required
                  />
                </div>
              </div>
              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="registroPOES"
                    checked={fincaData.registroPOES}
                    onChange={handleFincaDataChange}
                  />
                  Cuenta con registro POES? (si/no)
                </label>
                <label>
                  <input
                    type="checkbox"
                    name="cuadroVacunacion"
                    checked={fincaData.cuadroVacunacion}
                    onChange={handleFincaDataChange}
                  />
                  Realiza cuadro de vacunación? (si/no)
                </label>
                <label>
                  <input
                    type="checkbox"
                    name="medidasSanitarias"
                    checked={fincaData.medidasSanitarias}
                    onChange={handleFincaDataChange}
                  />
                  Realiza medidas sanitarias y de bioseguridad? (si/no)
                </label>
              </div>
              <div className="form-row">
                <button
                  type="button"
                  className="select-location-button"
                  onClick={() => setSelectingLocation(true)}
                >
                  {fincaData.ubicacion ? 'Ubicación seleccionada ✅' : 'Seleccionar ubicación en el mapa'}
                </button>
                {fincaData.ubicacion && (
                  <div className="coordinates-display">
                    <label>Coordenadas</label>
                    <input
                      type="text"
                      value={`${fincaData.ubicacion?.lat || ''}, ${fincaData.ubicacion?.lng || ''}`}
                      readOnly
                    />
                  </div>
                )}
              </div>
              <button type="submit" className="submit-button">
                Registrar</button>
            </form>
          </div>
        )}

        {/* Formulario de registro de producción */}
        {showRegistroProduccion && (
          <RegistroProduccion
            fincaId={selectedFincaId}
            onClose={() => setShowRegistroProduccion(false)}
          />
        )}

        {/* Formulario de registro de usuarios */}
        {showRegisterForm && (
          <RegisterForm onClose={() => setShowRegisterForm(false)} />
        )}
      </div>
    </div>
  );
};

export default MapaFincas;
