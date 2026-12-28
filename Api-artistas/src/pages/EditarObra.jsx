import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Editar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [obra, setObra] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    api.get(`/obras/${id}/`).then(r => setObra(r.data)).catch(console.error);
    api.get('/categorias/').then(r => setCategorias(r.data)).catch(console.error);
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrores({});
    const formData = new FormData(e.target);
    if (!formData.get('imagen')?.name) {
      formData.delete('imagen');
    }

    try {
      await api.patch(`/obras/${id}/`, formData);
      navigate(`/obras/${id}`);
    } catch (err) {
      setErrores(err.response?.data ?? {});
    }
  };

  if (!obra) return <div className="page-container"><p>Cargando...</p></div>;

  return (
    <div className="page-container">
      <form onSubmit={handleSubmit} className="form-box">
        <h2>Editar Obra</h2>

        <div className="form-group">
          <label>Titulo *</label>
          <input name="titulo" defaultValue={obra.titulo} className="input-control" />
          {errores.titulo && <small className="text-error">{errores.titulo}</small>}
        </div>

        <div className="form-group">
          <label>Descripcion</label>
          <textarea name="descripcion" defaultValue={obra.descripcion || ''} className="textarea-control" />
        </div>

        <div className="form-group">
          <label>Categoria</label>
          <select name="categoria" defaultValue={obra.categoria?.id || ''} className="select-control">
            <option value="">Sin Categoria</option>
            {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Cambiar Imagen (opcional)</label>
          <input type="file" name="imagen" accept="image/*" />
        </div>

        <div className="flex-row">
          <button type="submit" className="btn btn-success">Guardar Cambios</button>
          <button type="button" className="btn btn-danger" onClick={() => navigate(`/obras/${id}`)}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}