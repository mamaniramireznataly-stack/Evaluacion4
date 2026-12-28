import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import GaleriaObras from './pages/Galeria';
import DetalleObra from './pages/Detalle';
import CrearObra from './pages/CrearObra';
import Artistas from './pages/Artistas';
import Exposiciones from './pages/Exposiciones';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="nav-link">Galería de Obras</Link>
        <Link to="/obras/nueva" className="nav-link">Nueva Obra</Link>
        <Link to="/artistas" className="nav-link">Artistas</Link>
        <Link to="/exposiciones" className="nav-link">Exposiciones</Link>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<GaleriaObras />} />
          <Route path="/obras/nueva" element={<CrearObra />} />
          <Route path="/obras/:id" element={<DetalleObra />} />
          <Route path="/artistas" element={<Artistas />} />
          <Route path="/exposiciones" element={<Exposiciones />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;