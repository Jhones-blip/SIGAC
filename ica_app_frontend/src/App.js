// App.js
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/login";
import MapaFincas from "./components/MapaFincas";
import Home from "./components/Home"; 
import { useState } from 'react';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  // Componente para rutas protegidas
  function PrivateRoute({ children }) {
    return token ? children : <Navigate to="/login" replace />;
  }

  return (
    <Router>
      <Routes>
        {/* Ruta principal: Home informativo */}
        <Route path="/" element={<Home />} />

        {/* Ruta de login */}
        <Route path="/login" element={<Login setToken={setToken} />} />

        {/* Ruta protegida: Mapa */}
        <Route
          path="/mapa"
          element={
            <PrivateRoute>
              <MapaFincas />
            </PrivateRoute>
          }
        />

        {/* Redirección por defecto (opcional) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
