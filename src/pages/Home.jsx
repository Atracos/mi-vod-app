import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies';

export default function Home() {
  // ESTADOS
  const [filter, setFilter] = useState('Todas');
  const [userRatings, setUserRatings] = useState({});
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // 1. CARGA INICIAL (localStorage)
  useEffect(() => {
    const savedRatings = JSON.parse(localStorage.getItem('ratings')) || {};
    setUserRatings(savedRatings);

    const savedFavs = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(savedFavs);
  }, []);

  // 2. FUNCIÓN FAVORITOS
  const toggleFavorite = (movieId) => {
    let newFavs = favorites.includes(movieId)
      ? favorites.filter(id => id !== movieId)
      : [...favorites, movieId];
    
    localStorage.setItem('favorites', JSON.stringify(newFavs));
    setFavorites(newFavs);
  };

  // 3. LÓGICA DE FILTRADO DOBLE (Categoría + Buscador)
  const finalFilteredMovies = movies
    // Primero filtramos por categoría (la lógica que ya tenías)
    .filter(movie => filter === 'Todas' || movie.category === filter)
    // Luego filtramos por nombre (lo que escribas en el buscador)
    .filter(movie => 
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-4xl font-black mb-8 text-slate-900 tracking-tighter">Catálogo Completo 🍿</h1>
      
      {/* SECCIÓN DE FILTROS Y BUSCADOR */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 mb-10 space-y-6">
        
        {/* BARRA DE BÚSQUEDA MODERNA */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 text-xl">
            🔍
          </span>
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} // Actualiza el estado al escribir
            placeholder="Buscar película por título (ej: Joker, Batman...)"
            className="w-full p-4 pl-12 border border-slate-200 rounded-xl shadow-inner bg-slate-50 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 focus:outline-none text-lg transition"
          />
        </div>

        {/* BOTONES DE FILTRO DE CATEGORÍA */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
          <span className="text-slate-500 font-medium py-2 pr-2">Filtrar por:</span>
          {['Todas', 'Sci-Fi', 'Drama', 'Acción'].map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-bold transition shadow-sm ${
                filter === cat 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* REJILLA DE PELÍCULAS (Usamos la lista con doble filtro) */}
      {finalFilteredMovies.length === 0 ? (
        // Mensaje si no hay resultados
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow">
          <p className="text-6xl mb-4">🕵️‍♂️</p>
          <p className="text-2xl font-bold text-slate-700">No hemos encontrado ninguna película</p>
          <p className="text-slate-500 mt-2">Prueba a buscar otro título o cambia de categoría.</p>
        </div>
      ) : (
        // Grid de películas
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {finalFilteredMovies.map(movie => {
            const userVoto = userRatings[movie.id] || 0;
            const currentAverage = userVoto > 0 
              ? ((movie.rating * 5 + userVoto) / 6).toFixed(1) 
              : movie.rating;
            
            const isFav = favorites.includes(movie.id);

            return (
              <div key={movie.id} className="bg-white border border-slate-100 rounded-xl p-4 shadow-md flex flex-col transition hover:shadow-xl group">
                
                {/* IMAGEN CON CORAZÓN FLOTANTE */}
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img src={movie.image} alt={movie.title} className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-105" />
                  <button 
                    onClick={() => toggleFavorite(movie.id)}
                    className="absolute top-3 right-3 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg hover:scale-125 transition duration-200"
                    title={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}
                  >
                    {isFav ? '❤️' : '🤍'}
                  </button>
                </div>

                <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition">{movie.title}</h2>
                <p className="text-gray-500 font-medium mb-4">{movie.category}</p>
                
                <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-100">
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
}