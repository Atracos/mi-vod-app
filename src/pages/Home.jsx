import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies';

export default function Home() {
  const [filter, setFilter] = useState('Todas');
  const [userRatings, setUserRatings] = useState({});

  // Leemos las notas guardadas al cargar el catálogo
  useEffect(() => {
    const savedRatings = JSON.parse(localStorage.getItem('ratings')) || {};
    setUserRatings(savedRatings);
  }, []);

  // Filtramos las películas según el botón pulsado
  const filteredMovies = filter === 'Todas' 
    ? movies 
    : movies.filter(m => m.category === filter);

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-black mb-6 text-slate-900">Catálogo de Películas 🍿</h1>
      
      {/* BOTONES DE FILTRO */}
      <div className="flex gap-4 mb-8">
        {['Todas', 'Sci-Fi', 'Drama', 'Acción'].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-lg font-bold transition shadow-sm ${
              filter === cat 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* REJILLA DE PELÍCULAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMovies.map(movie => {
          // EL TRUCO: Calculamos la media igual que en la ficha
          const userVoto = userRatings[movie.id] || 0;
          const currentAverage = userVoto > 0 
            ? ((movie.rating * 5 + userVoto) / 6).toFixed(1) 
            : movie.rating;

          return (
            <div key={movie.id} className="bg-white border border-slate-100 rounded-xl p-4 shadow-md flex flex-col transition hover:shadow-xl">
              <img src={movie.image} alt={movie.title} className="w-full h-96 object-cover rounded-lg mb-4" />
              <h2 className="text-xl font-bold text-slate-900">{movie.title}</h2>
              <p className="text-gray-500 font-medium mb-4">{movie.category}</p>
              
              <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-100">
                <Link to={`/movie/${movie.id}`} className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                  Ver ficha
                </Link>
                {/* Mostramos la media real actualizada */}
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-md font-bold text-lg border border-yellow-200">
                  ⭐ {currentAverage}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}