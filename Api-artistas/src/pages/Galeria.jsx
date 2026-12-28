import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function GaleriaObras() {
  const [obras, setObras] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [artistaId, setArtistaId] = useState('');
  const [categoriaId, setCategoriaId] = useState('');

  useEffect(() => {
    api.get('/artistas/').then(r => setArtistas(r.data));
    api.get('/categorias/').then(r => setCategorias(r.data));
  }, []);

  useEffect(() => {
    api.get('/obras/', { params: { artista: artistaId || undefined, categoria: categoriaId || undefined } })
      .then(r => setObras(r.data))
      .catch(console.error);
  }, [artistaId, categoriaId]);

  return (
    <div className="page-container">
      <h1 className="page-title">Galería de Obras</h1>

      <div className="flex-row">
        <select className="select-control" value={artistaId} onChange={e => setArtistaId(e.target.value)}>
          <option value="">Todos los artistas</option>
          {artistas.map(a => <option key={a.id} value={a.id}>{a.nombre}</option>)}
        </select>

        <select className="select-control" value={categoriaId} onChange={e => setCategoriaId(e.target.value)}>
          <option value="">Todas las categorías</option>
          {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
        </select>
      </div>

      <div className="grid-cards">
        {obras.map(obra => (
          <div key={obra.id} className="card">
            {obra.imagen
              ? <img src={obra.imagen} alt={obra.titulo} className="card-img" />
              : <div className="artwork-placeholder">Imagen no insertada</div>}
            <h3>{obra.titulo}</h3>
            <p><strong>Artista:</strong> {obra.artista?.nombre ?? 'Desconocido'}</p>
            <p><strong>Categoría:</strong> {obra.categoria?.nombre ?? 'Sin categoría'}</p>
            <Link to={`/obras/${obra.id}`} className="btn btn-primary">Ver Detalle</Link>
          </div>
        ))}
      </div>
    </div>
  );
}