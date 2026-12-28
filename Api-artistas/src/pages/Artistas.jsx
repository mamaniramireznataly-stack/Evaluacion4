import { useState, useEffect } from 'react';
import api from '../api';

export default function Artistas() {
  const [artistas, setArtistas] = useState([]);
  const [obras, setObras] = useState([]);
  const [artistaSel, setArtistaSel] = useState(null);
  const [errores, setErrores] = useState({});
  const cargarArtistas = () => api.get('/artistas/').then(r => setArtistas(r.data)).catch(console.error);

  useEffect(() => { cargarArtistas(); }, []);
  const handleCrear = async (e) => {
    e.preventDefault();
    setErrores({});
    const data = Object.fromEntries(new FormData(e.target));

    if (data.contacto && !/\S+@\S+\.\S+/.test(data.contacto)) {
      return setErrores({ contacto: 'Email con formato invalido' });
    }

    try {
      await api.post('/artistas/', data);
      e.target.reset();
      cargarArtistas();
    } catch (err) {
      setErrores(err.response?.data ?? {});
    }
  };

  const handleEliminar = async (id, nombre) => {
    if (confirm(`Atencion: Eliminar a "${nombre}" borrara tambien todas sus obras.`)) {
      await api.delete(`/artistas/${id}/`);
      if (artistaSel?.id === id) setArtistaSel(null);
      cargarArtistas();
    }
  };

  const verObras = (artista) => {
    setArtistaSel(artista);
    api.get('/obras/', { params: { artista: artista.id } }).then(r => setObras(r.data));
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Artistas</h1>

      <div className="flex-row" style={{ alignItems: 'flex-start' }}>
        <form onSubmit={handleCrear} className="form-box">
          <h2>Registrar Artista</h2>

          <div className="form-group">
            <label>Nombre *</label>
            <input name="nombre" className="input-control" />
            {errores.nombre && <small className="text-error">{errores.nombre}</small>}
          </div>

          <div className="form-group">
            <label>Contacto (Email)</label>
            <input name="contacto" type="email" className="input-control" placeholder="correo@ejemplo.com" />
            {errores.contacto && <small className="text-error">{errores.contacto}</small>}
          </div>

          <div className="form-group">
            <label>Biografia</label>
            <textarea name="biografia" className="textarea-control" />
          </div>

          <button type="submit" className="btn btn-success">Guardar Artista</button>
        </form>

        <div style={{ flex: 1 }}>
          <div className="grid-cards">
            {artistas.map(a => (
              <div key={a.id} className="card">
                <h3>{a.nombre}</h3>
                <p><strong>Contacto:</strong> {a.contacto || 'Sin contacto'}</p>
                <p>{a.biografia || 'Sin biografia.'}</p>
                
                <div className="flex-row" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <button className="btn btn-primary" onClick={() => verObras(a)}>Ver Obras</button>
                  <button className="btn btn-danger" onClick={() => handleEliminar(a.id, a.nombre)}>Eliminar</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {artistaSel && (
        <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
          <h2>Obras de {artistaSel.nombre}</h2>
          <div className="grid-cards">
            {obras.length === 0 ? <p>Sin obras asociadas.</p> : obras.map(o => (
              <div key={o.id} className="card">
                {o.imagen
                  ? <img src={o.imagen} alt={o.titulo} className="card-img" />
                  : <div className="artwork-placeholder">Imagen no insertada</div>}
                <h4>{o.titulo}</h4>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}