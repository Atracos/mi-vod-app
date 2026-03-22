import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Detail from './pages/Detail';
import { movies } from './data/movies';

// Componentes rápidos para las páginas estáticas
const Contacto = () => <div className="p-10 text-2xl font-bold text-slate-800">Página de Contacto: info@tuwebapp.com</div>;
const AvisoLegal = () => <div className="p-10 text-gray-600">Este es el aviso legal de la plataforma VOD.</div>;

// COMPONENTE FAVORITOS MEJORADO (Con botón de eliminar)
const Favoritos = () => {
  const [favoriteMovies, setFavoriteMovies] = useState([]);
  const [userRatings, setUserRatings] = useState({});

  useEffect(() => {
    // 1. Leemos favoritos
    const savedFavs = JSON.parse(localStorage.getItem('favorites')) || [];
    
    // 2. Leemos notas para la media
    const savedRatings = JSON.parse(localStorage.getItem('ratings')) || {};
    setUserRatings(savedRatings);

    // 3. Filtramos las películas
    const pelisParaMostrar = savedFavs.map(fav => {
      if (typeof fav === 'object') return fav;
      return movies.find(m => m.id.toString() === fav.toString());
    }).filter(Boolean);
    
    setFavoriteMovies(pelisParaMostrar);
  }, []);

  // NUEVA FUNCIÓN: Quitar de favoritos directamente desde aquí
  const removeFavorite = (movieId) => {
    // 1. Lo borramos del navegador
    const savedFavs = JSON.parse(localStorage.getItem('favorites')) || [];
    const newFavs = savedFavs.filter(id => id.toString() !== movieId.toString());
    localStorage.setItem('favorites', JSON.stringify(newFavs));

    // 2. Lo borramos de la pantalla al instante
    setFavoriteMovies(favoriteMovies.filter(movie => movie.id !== movieId));
  };

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-black mb-8 text-slate-900">Mis Favoritos ⭐</h1>
      
      {favoriteMovies.length === 0 ? (
        <p className="text-gray-500 text-xl font-medium">Aún no has añadido ninguna película a favoritos.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favoriteMovies.map((movie, index) => {
            const userVoto = userRatings[movie.id] || 0;
            const currentAverage = userVoto > 0 
              ? ((movie.rating * 5 + userVoto) / 6).toFixed(1) 
              : movie.rating;

            return (
              <div key={index} className="bg-white border rounded-xl p-4 shadow-md flex flex-col transition hover:shadow-lg">
                
                {/* IMAGEN CON BOTÓN FLOTANTE PARA QUITAR FAVORITO */}
                <div className="relative">
                  <img src={movie.image} alt={movie.title} className="w-full h-96 object-cover rounded-lg mb-4" />
                  <button 
                    onClick={() => removeFavorite(movie.id)}
                    className="absolute top-3 right-3 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg hover:scale-125 transition duration-200"
                    title="Quitar de favoritos"
                  >
                    ❤️
                  </button>
                </div>

                <h2 className="text-xl font-bold text-slate-800">{movie.title}</h2>
                <p className="text-gray-500 font-medium mb-4">{movie.category}</p>
                
                <div className="mt-auto flex justify-between items-center pt-4 border-t">
                  <Link to={`/movie/${movie.id}`} className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                    Ver ficha
                  </Link>
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-md font-bold text-lg border border-yellow-200">
                    ⭐ {currentAverage}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// APP PRINCIPAL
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