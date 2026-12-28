import { useState, useEffect } from 'react';
import api from '../api';

export default function Exposiciones() {
  const [exposiciones, setExposiciones] = useState([]);
  const [obras, setObras] = useState([]);
  const [obrasSeleccionadas, setObrasSeleccionadas] = useState([]);
  const [errores, setErrores] = useState({});

  const cargarDatos = () => {
    api.get('/exposiciones/').then(r => setExposiciones(r.data)).catch(console.error);
    api.get('/obras/').then(r => setObras(r.data)).catch(console.error);
  };

  useEffect(() => { cargarDatos(); }, []);

  const handleSeleccionObra = (id) => {
    setObrasSeleccionadas(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleCrear = async (e) => {
    e.preventDefault();
    setErrores({});
    const formData = new FormData(e.target);
    const fechaInicio = formData.get('fecha_inicio');
    const fechaFin = formData.get('fecha_fin');

    if (fechaInicio && fechaFin && fechaFin < fechaInicio) {
      return setErrores({ fecha_fin: 'La fecha de termino no puede ser anterior a la de inicio' });
    }

    if (obrasSeleccionadas.length === 0) {
      return setErrores({ obras: 'Debe seleccionar al menos una obra' });
    }

    const payload = {
      titulo: formData.get('titulo'),
      descripcion: formData.get('descripcion'),
      fecha_inicio: fechaInicio,
      fecha_fin: fechaFin,
      obras: obrasSeleccionadas
    };

    try {
      await api.post('/exposiciones/', payload);
      e.target.reset();
      setObrasSeleccionadas([]);
      cargarDatos();
    } catch (err) {
      setErrores(err.response?.data ?? {});
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Exposiciones</h1>

      <div className="flex-row" style={{ alignItems: 'flex-start' }}>
        <form onSubmit={handleCrear} className="form-box">
          <h2>Registrar Exposicion</h2>

          <div className="form-group">
            <label>Titulo *</label>
            <input name="titulo" className="input-control" />
            {errores.titulo && <small className="text-error">{errores.titulo}</small>}
          </div>

          <div className="form-group">
            <label>Descripcion</label>
            <textarea name="descripcion" className="textarea-control" />
          </div>

          <div className="form-group">
            <label>Fecha Inicio (YYYY-MM-DD) *</label>
            <input name="fecha_inicio" type="date" className="input-control" />
            {errores.fecha_inicio && <small className="text-error">{errores.fecha_inicio}</small>}
          </div>

          <div className="form-group">
            <label>Fecha Fin (YYYY-MM-DD) *</label>
            <input name="fecha_fin" type="date" className="input-control" />
            {errores.fecha_fin && <small className="text-error">{errores.fecha_fin}</small>}
          </div>

          <div className="form-group">
            <label>Obras *</label>
            <div style={{ maxHeight: '150px', overflowY: 'auto', border: '1px solid #ccc', padding: '0.5rem', borderRadius: '4px' }}>
              {obras.map(o => (
                <label key={o.id} style={{ display: 'block', marginBottom: '0.3rem' }}>
                  <input 
                    type="checkbox" 
                    checked={obrasSeleccionadas.includes(o.id)} 
                    onChange={() => handleSeleccionObra(o.id)} 
                  /> {o.titulo}
                </label>
              ))}
            </div>
            {errores.obras && <small className="text-error">{errores.obras}</small>}
          </div>

          <button type="submit" className="btn btn-success">Guardar Exposicion</button>
        </form>

        <div style={{ flex: 1 }}>
          <div className="grid-cards">
            {exposiciones.map(e => (
              <div key={e.id} className="card">
                <h3>{e.titulo}</h3>
                <p>{e.descripcion || 'Sin descripcion.'}</p>
                <p><strong>Inicio:</strong> {e.fecha_inicio}</p>
                <p><strong>Fin:</strong> {e.fecha_fin}</p>
                <p><strong>Obras incluidas:</strong> {e.obras?.length || 0}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}