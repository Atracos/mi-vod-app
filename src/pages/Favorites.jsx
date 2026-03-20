import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Favorites = () => {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    const savedFavs = JSON.parse(localStorage.getItem('favs') || '[]');
    setFavs(savedFavs);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Mis Favoritos ❤️</h1>
      {favs.length === 0 ? (
        <p>No tienes películas favoritas todavía.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {favs.map(movie => (
            <div key={movie.id} className="border p-4 rounded shadow">
              <h2 className="text-xl font-bold">{movie.title}</h2>
              <Link to={`/movie/${movie.id}`} className="text-blue-500 underline">Ver ficha</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default Favorites;