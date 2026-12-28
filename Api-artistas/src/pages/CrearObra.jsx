import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function CrearObra() {
  const navigate = useNavigate();
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    api.get('/artistas/').then(r => setArtistas(r.data));
    api.get('/categorias/').then(r => setCategorias(r.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrores({});
    try {
      await api.post('/obras/', new FormData(e.target));
      navigate('/');
    } catch (err) {
      setErrores(err.response?.data ?? {});
    }
  };

  return (
    <div className="page-container">
      <form onSubmit={handleSubmit} className="form-box">
        <h2>Registrar Obra</h2>

        <div className="form-group">
          <label>Título *</label>
          <input name="titulo" className="input-control" />
          {errores.titulo && <small className="text-error">{errores.titulo}</small>}
        </div>

        <div className="form-group">
          <label>Descripción</label>
          <textarea name="descripcion" className="textarea-control" />
        </div>

        <div className="form-group">
          <label>Artista *</label>
          <select name="artista" className="select-control">
            <option value="">Seleccione Artista</option>
            {artistas.map(a => <option key={a.id} value={a.id}>{a.nombre}</option>)}
          </select>
          {errores.artista && <small className="text-error">{errores.artista}</small>}
        </div>

        <div className="form-group">
          <label>Categoría</label>
          <select name="categoria" className="select-control">
            <option value="">Sin Categoría</option>
            {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Imagen</label>
          <input type="file" name="imagen" accept="image/*" />
        </div>

        <button type="submit" className="btn btn-success">Guardar Obra</button>
      </form>
    </div>
  );
}