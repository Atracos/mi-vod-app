import { useState } from 'react';
import { movies } from '../data/movies';
import { Link } from 'react-router-dom';

const Home = () => {
  const [filter, setFilter] = useState('Todas');
  const categories = ['Todas', 'Sci-Fi', 'Drama', 'Acción'];

  const filteredMovies = filter === 'Todas' 
    ? movies 
    : movies.filter(m => m.category === filter);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Catálogo de Películas</h1>
      
      {/* Filtros */}
      <div className="flex gap-4 mb-8">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded ${filter === cat ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Rejilla de Películas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredMovies.map(movie => (
          <div key={movie.id} className="border p-4 rounded shadow hover:shadow-lg transition">
            <img src={movie.image} alt={movie.title} className="w-full h-48 object-cover mb-4" />
            <h2 className="text-xl font-bold">{movie.title}</h2>
            <p className="text-gray-600">{movie.category}</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-yellow-500 font-bold">⭐ {movie.rating}</span>
              <Link to={`/movie/${movie.id}`} className="bg-blue-500 text-white px-3 py-1 rounded">Ver ficha</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;