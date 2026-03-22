import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies'; // Asegúrate de que la ruta sea correcta

export default function Favorites() {
  const [favoriteMovies, setFavoriteMovies] = useState([]);

  useEffect(() => {
    // 1. Leemos los favoritos que guardaste en tu navegador
    const savedFavs = JSON.parse(localStorage.getItem('favorites')) || [];
    
    // 2. Filtramos nuestras películas originales para mostrar solo las que están guardadas
    // (Funciona tanto si guardaste solo el ID como si guardaste el objeto entero)
    const pelisParaMostrar = movies.filter(movie => 
      savedFavs.includes(movie.id) || savedFavs.some(fav => fav.id === movie.id)
    );
    
    setFavoriteMovies(pelisParaMostrar);
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Mis Películas Favoritas ⭐</h1>
      
      {favoriteMovies.length === 0 ? (
        <p className="text-gray-500 text-lg">Aún no has añadido ninguna película a favoritos.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteMovies.map(movie => (
            <div key={movie.id} className="border rounded-lg p-4 shadow-sm bg-white">
              <img src={movie.image} alt={movie.title} className="w-full h-80 object-cover rounded-md mb-4" />
              <h2 className="text-xl font-bold">{movie.title}</h2>
              <p className="text-gray-600 mb-4">{movie.category}</p>
              <div className="flex justify-between items-center">
                <Link to={`/movie/${movie.id}`} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  Ver ficha
                </Link>
                <span className="text-yellow-500 font-bold">⭐ {movie.rating}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}