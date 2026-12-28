import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function Detalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [obra, setObra] = useState(null);
  const [errores, setErrores] = useState({});

  const cargarObra = () => {
    api.get(`/obras/${id}/`).then(r => setObra(r.data)).catch(console.error);
  };

  useEffect(() => { cargarObra(); }, [id]);

  const handleComentario = async (e) => {
    e.preventDefault();
    setErrores({});
    const data = Object.fromEntries(new FormData(e.target));
    data.obra = id;

    try {
      await api.post('/comentarios/', data);
      e.target.reset();
      cargarObra();
    } catch (err) {
      setErrores(err.response?.data ?? {});
    }
  };

  const handleEliminar = async () => {
    if (confirm('Atencion: Eliminar esta obra borrara tambien sus comentarios.')) {
      await api.delete(`/obras/${id}/`);
      navigate('/');
    }
  };

  if (!obra) return <div className="page-container"><p>Cargando...</p></div>;

  return (
    <div className="page-container">
      <div className="flex-row" style={{ justifyContent: 'space-between', marginBottom: '1rem' }}>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Volver a Galeria</button>
        <div className="flex-row">
          <Link to={`/obras/${obra.id}/editar`} className="btn btn-primary" style={{ backgroundColor: '#ffc107', color: '#000' }}>Editar</Link>
          <button className="btn btn-danger" onClick={handleEliminar}>Eliminar</button>
        </div>
      </div>

      <h1 className="page-title">{obra.titulo}</h1>
      {obra.imagen
        ? <img src={obra.imagen} alt={obra.titulo} className="card-img artwork-detail-img" />
        : <div className="artwork-placeholder artwork-detail-placeholder">Imagen no insertada</div>}

      <p style={{ margin: '1rem 0' }}>{obra.descripcion || 'Sin descripcion.'}</p>
      <p><strong>Artista:</strong> {obra.artista?.nombre ?? 'Desconocido'}</p>
      <p><strong>Categoria:</strong> {obra.categoria?.nombre ?? 'Sin categoria'}</p>

      <hr style={{ margin: '2rem 0', border: '0', borderTop: '1px solid #ddd' }} />

      <h2>Comentarios</h2>
      <div style={{ marginBottom: '1.5rem' }}>
        {obra.comentarios?.length === 0 ? (
          <p>Sin comentarios.</p>
        ) : (
          obra.comentarios?.map(c => (
            <div key={c.id} style={{ padding: '0.5rem', background: '#fff', borderRadius: '4px', marginBottom: '0.5rem', borderLeft: '3px solid #007bff' }}>
              <strong>{c.autor}:</strong> {c.texto}
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleComentario} className="form-box">
        <h3>Dejar un comentario</h3>

        <div className="form-group">
          <label>Nombre (Autor) *</label>
          <input name="autor" className="input-control" />
          {errores.autor && <small className="text-error">{errores.autor}</small>}
        </div>

        <div className="form-group">
          <label>Comentario *</label>
          <textarea name="texto" className="textarea-control" />
          {errores.texto && <small className="text-error">{errores.texto}</small>}
        </div>

        <button type="submit" className="btn btn-primary">Publicar Comentario</button>
      </form>
    </div>
  );
}
