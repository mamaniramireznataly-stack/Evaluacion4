import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import GaleriaObras from './pages/Galeria';
import DetalleObra from './pages/DetalleObra';
import CrearObra from './pages/CrearObra';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="nav-link">Galería de Obras</Link>
        <Link to="/obras/nueva" className="nav-link">Nueva Obra</Link>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<GaleriaObras />} />
          <Route path="/obras/nueva" element={<CrearObra />} />
          <Route path="/obras/:id" element={<DetalleObra />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;