import React, { useState } from 'react';
import './RegistroProduccion.css';
import axios from 'axios';

const RegistroProduccion = ({ fincaId, onClose }) => {
  const [numGalpones, setNumGalpones] = useState(1);
const [formData, setFormData] = useState({
  fecha: '',
  galpones: [ // Inicializa con 1 galpón por defecto
    {
      tipo_produccion: 'Ponedora',
      num_gallinas: '',
      raza: 'Isa Brown',
      semanas_vida: '',
      alimento: 'Comercial',
      gramos_alimento: '',
      huevos_semana: '',
      peso_promedio: '',
      material: 'Madera',
      comederos: { tipo: 'Tolva', cantidad: '' },
      bebederos: { tipo: 'Campana', cantidad: '' },
      metros_cuadrados: '',
      sistema_galpon: 'Abierto',
      destino: 'Consumo propio',
      tipo_venta: 'Almacén',
      tipo_panal: 'AAA',
      precio_panal: '',
      precio_libra: ''
    }
  ]
});


  // Opciones para los select
  const opcionesGalpones = [1, 2, 3, 4, 5];
  const opcionesProduccion = ['Ponedora', 'Engorde', 'Reproducción'];
  const opcionesRaza = ['Isa Brown', 'Criolla', 'Cohman Brown', 'Hy-line Brown', 'Leghron'];
  const opcionesAlimento = ['Comercial', 'Artesanal', 'Otro'];
  const opcionesMaterial = ['Madera', 'Cemento', 'Guadua', 'Metal', 'Otro'];
  const opcionesComederos = ['Tolva', 'Canal', 'Manual', 'Automático', 'Artesanal'];
  const opcionesBebederos = ['Campana', 'Cubeta', 'Automático', 'Artesanal', 'Nipple'];
  const opcionesSistema = ['Cerrado', 'Abierto', 'Suelo', 'Cama', 'Jaula', 'Ambiente controlado'];
  const opcionesDestino = ['Consumo propio', 'Venta'];
  const opcionesTipoVenta = ['Almacén', 'Tienda', 'Independiente', 'Empresa'];
  const opcionesPanales = ['AAA', 'AA', 'A', 'B', 'C'];

  // Manejar el cambio en el número de galpones
  const handleNumGalponesChange = (e) => {
  const num = parseInt(e.target.value);
  setNumGalpones(num);

  // Si el número de galpones aumenta, agrega galpones vacíos
  // Si disminuye, recorta el array
  const newGalpones = [...formData.galpones];
  while (newGalpones.length < num) {
    newGalpones.push({
      tipo_produccion: 'Ponedora',
      num_gallinas: '',
      raza: 'Isa Brown',
      semanas_vida: '',
      alimento: 'Comercial',
      gramos_alimento: '',
      huevos_semana: '',
      peso_promedio: '',
      material: 'Madera',
      comederos: { tipo: 'Tolva', cantidad: '' },
      bebederos: { tipo: 'Campana', cantidad: '' },
      metros_cuadrados: '',
      sistema_galpon: 'Abierto',
      destino: 'Consumo propio',
      tipo_venta: 'Almacén',
      tipo_panal: 'AAA',
      precio_panal: '',
      precio_libra: ''
    });
  }
  newGalpones.length = num; // Recorta si el número de galpones disminuye
  setFormData({ ...formData, galpones: newGalpones });
};


  // Manejar cambios en los campos de los galpones
  const handleGalponChange = (index, field, value) => {
    const updatedGalpones = [...formData.galpones];
    updatedGalpones[index][field] = value;
    setFormData({ ...formData, galpones: updatedGalpones });
  };

  // Manejar el envío del formulario
  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post(
      'http://localhost:4000/api/produccion',
      {
        finca_id: fincaId,
        fecha: formData.fecha,
        galpones: formData.galpones.map((galpon, index) => ({
          galpon_num: index + 1,
          tipo_produccion: galpon.tipo_produccion,
          num_gallinas: galpon.num_gallinas,
          raza: galpon.raza,
          semanas_vida: galpon.semanas_vida,
          alimento: galpon.alimento,
          gramos_alimento: galpon.gramos_alimento,
          huevos_semana: galpon.huevos_semana,
          peso_promedio: galpon.peso_promedio,
          material: galpon.material,
          comederos: galpon.comederos,
          bebederos: galpon.bebederos,
          metros_cuadrados: galpon.metros_cuadrados,
          sistema_galpon: galpon.sistema_galpon,
          destino: galpon.destino,
          tipo_venta: galpon.tipo_venta,
          tipo_panal: galpon.tipo_panal,
          precio_panal: galpon.precio_panal,
          precio_libra: galpon.precio_libra
        }))
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    );
    alert("Registro de producción guardado exitosamente");
    onClose();
  } catch (err) {
    console.error("Error al guardar registro de producción:", err);
    alert(`Error al guardar registro de producción: ${err.response?.data?.error || err.message}`);
  }
};

  return (
    <div className="registro-produccion-modal">
      <div className="registro-produccion-content">
        <h3>Registro de Producción</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Fecha:</label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Número de Galpones:</label>
            <select
              value={numGalpones}
              onChange={handleNumGalponesChange}
              required
            >
              {opcionesGalpones.map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>

          {formData.galpones.map((galpon, index) => (
            <div key={index} className="galpon-section">
              <h4>Galpón {index + 1}</h4>
              <div className="form-group">
                <label>Tipo de Producción:</label>
                <select
                  value={galpon.tipo_produccion}
                  onChange={(e) => handleGalponChange(index, 'tipo_produccion', e.target.value)}
                  required
                >
                  {opcionesProduccion.map(opcion => (
                    <option key={opcion} value={opcion}>{opcion}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Número de Gallinas:</label>
                <input
                  type="number"
                  value={galpon.num_gallinas}
                  onChange={(e) => handleGalponChange(index, 'num_gallinas', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Raza:</label>
                <select
                  value={galpon.raza}
                  onChange={(e) => handleGalponChange(index, 'raza', e.target.value)}
                  required
                >
                  {opcionesRaza.map(opcion => (
                    <option key={opcion} value={opcion}>{opcion}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Semanas de Vida:</label>
                <input
                  type="number"
                  value={galpon.semanas_vida}
                  onChange={(e) => handleGalponChange(index, 'semanas_vida', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Alimento:</label>
                <select
                  value={galpon.alimento}
                  onChange={(e) => handleGalponChange(index, 'alimento', e.target.value)}
                  required
                >
                  {opcionesAlimento.map(opcion => (
                    <option key={opcion} value={opcion}>{opcion}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Gramos de Alimento/Día x Gallina:</label>
                <input
                  type="number"
                  value={galpon.gramos_alimento}
                  onChange={(e) => handleGalponChange(index, 'gramos_alimento', e.target.value)}
                  required
                />
              </div>

              {/* Campos condicionales según el tipo de producción */}
              {galpon.tipo_produccion === 'Ponedora' || galpon.tipo_produccion === 'Reproducción' ? (
                <div className="form-group">
                  <label>Huevos por Semana:</label>
                  <input
                    type="number"
                    value={galpon.huevos_semana}
                    onChange={(e) => handleGalponChange(index, 'huevos_semana', e.target.value)}
                    required
                  />
                </div>
              ) : (
                <div className="form-group">
                  <label>Peso Promedio por Semana (g):</label>
                  <input
                    type="number"
                    value={galpon.peso_promedio}
                    onChange={(e) => handleGalponChange(index, 'peso_promedio', e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="form-group">
                <label>Material del Galpón:</label>
                <select
                  value={galpon.material}
                  onChange={(e) => handleGalponChange(index, 'material', e.target.value)}
                  required
                >
                  {opcionesMaterial.map(opcion => (
                    <option key={opcion} value={opcion}>{opcion}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Comederos:</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <select
                    value={galpon.comederos.tipo}
                    onChange={(e) => handleGalponChange(index, 'comederos', { ...galpon.comederos, tipo: e.target.value })}
                    required
                  >
                    {opcionesComederos.map(opcion => (
                      <option key={opcion} value={opcion}>{opcion}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Cantidad"
                    value={galpon.comederos.cantidad}
                    onChange={(e) => handleGalponChange(index, 'comederos', { ...galpon.comederos, cantidad: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Bebederos:</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <select
                    value={galpon.bebederos.tipo}
                    onChange={(e) => handleGalponChange(index, 'bebederos', { ...galpon.bebederos, tipo: e.target.value })}
                    required
                  >
                    {opcionesBebederos.map(opcion => (
                      <option key={opcion} value={opcion}>{opcion}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Cantidad"
                    value={galpon.bebederos.cantidad}
                    onChange={(e) => handleGalponChange(index, 'bebederos', { ...galpon.bebederos, cantidad: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Metros Cuadrados:</label>
                <input
                  type="number"
                  value={galpon.metros_cuadrados}
                  onChange={(e) => handleGalponChange(index, 'metros_cuadrados', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Sistema del Galpón:</label>
                <select
                  value={galpon.sistema_galpon}
                  onChange={(e) => handleGalponChange(index, 'sistema_galpon', e.target.value)}
                  required
                >
                  {opcionesSistema.map(opcion => (
                    <option key={opcion} value={opcion}>{opcion}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Producto Destinado a:</label>
                <select
                  value={galpon.destino}
                  onChange={(e) => handleGalponChange(index, 'destino', e.target.value)}
                  required
                >
                  {opcionesDestino.map(opcion => (
                    <option key={opcion} value={opcion}>{opcion}</option>
                  ))}
                </select>
              </div>

              {/* Campos condicionales si el destino es "Venta" */}
              {galpon.destino === 'Venta' && (
                <>
                  <div className="form-group">
                    <label>Tipo de Venta:</label>
                    <select
                      value={galpon.tipo_venta}
                      onChange={(e) => handleGalponChange(index, 'tipo_venta', e.target.value)}
                      required
                    >
                      {opcionesTipoVenta.map(opcion => (
                        <option key={opcion} value={opcion}>{opcion}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Tipo de Panal:</label>
                    <select
                      value={galpon.tipo_panal}
                      onChange={(e) => handleGalponChange(index, 'tipo_panal', e.target.value)}
                      required
                    >
                      {opcionesPanales.map(opcion => (
                        <option key={opcion} value={opcion}>{opcion}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Precio por Panal:</label>
                    <input
                      type="number"
                      value={galpon.precio_panal}
                      onChange={(e) => handleGalponChange(index, 'precio_panal', e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Precio por Libra:</label>
                    <input
                      type="number"
                      value={galpon.precio_libra}
                      onChange={(e) => handleGalponChange(index, 'precio_libra', e.target.value)}
                      required
                    />
                  </div>
                </>
              )}
            </div>
          ))}

          <div className="form-actions">
            <button type="submit" className="submit-button">
              Guardar
            </button>
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegistroProduccion;
