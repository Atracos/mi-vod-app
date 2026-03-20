import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Detail from './pages/Detail';

// Componentes rápidos para las páginas estáticas (Requisito)
const Contacto = () => <div className="p-10 text-2xl font-bold">Página de Contacto: info@tuwebapp.com</div>;
const AvisoLegal = () => <div className="p-10 text-gray-600">Este es el aviso legal de la plataforma VOD.</div>;
const Favoritos = () => <div className="p-10 text-2xl">Aquí se verán tus favoritos (Próximamente)</div>;

function App() {
  return (
    <BrowserRouter>
      {/* BARRA DE NAVEGACIÓN */}
      <nav className="flex justify-between items-center p-6 bg-slate-900 text-white shadow-xl">
        <Link to="/" className="text-2xl font-black tracking-tighter text-blue-400">VOD-FLIX</Link>
        <div className="flex gap-6 font-medium">
          <Link to="/" className="hover:text-blue-400 transition">Catálogo</Link>
          <Link to="/favoritos" className="hover:text-blue-400 transition">Favoritos</Link>
          <Link to="/contacto" className="hover:text-blue-400 transition">Contacto</Link>
        </div>
      </nav>
      
      {/* RUTAS */}
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<Detail />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/legal" element={<AvisoLegal />} />
          <Route path="/favoritos" element={<Favoritos />} />
        </Routes>
      </div>

      <footer className="p-6 bg-slate-200 text-center text-sm text-gray-600">
        <Link to="/legal" className="hover:underline">Aviso Legal</Link> | © 2026 VOD-App
      </footer>
    </BrowserRouter>
  );
}

export default App;