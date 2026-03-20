import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { movies as initialMovies } from '../data/movies';

const Detail = () => {
  const { id } = useParams();
  const movie = initialMovies.find(m => m.id === parseInt(id));

  // ESTADOS PARA EL 7.5 (Interactividad)
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [userRating, setUserRating] = useState(0);
  const [ratings, setRatings] = useState([movie.rating]); // Empezamos con la nota base

  // Lógica: Calcular media (Para el documento: "Uso de Array.reduce para promedio")
  const averageRating = (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { text: newComment, date: new Date().toLocaleDateString() }]);
    setNewComment("");
  };

  const handleAddRating = (val) => {
    setUserRating(val);
    setRatings([...ratings, val]);
  };

    // Añade esta función dentro de tu componente Detail
    const addToFavorites = () => {
    const currentFavs = JSON.parse(localStorage.getItem('favs') || '[]');
    if (!currentFavs.find(f => f.id === movie.id)) {
        const updatedFavs = [...currentFavs, movie];
        localStorage.setItem('favs', JSON.stringify(updatedFavs));
        alert("¡Añadida a favoritos! ❤️");
    } else {
        alert("Ya está en tus favoritos");
    }
    };

  if (!movie) return <p className="p-10">Película no encontrada.</p>;

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-xl mt-10">
      <div className="flex flex-col md:flex-row gap-8">
        <img src={movie.image} alt={movie.title} className="w-full md:w-1/3 rounded-lg shadow-md" />
        
        <div className="flex-1">
          <h1 className="text-4xl font-extrabold text-slate-800">{movie.title}</h1>
          <p className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold my-4">
            {movie.category}
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">{movie.description}</p>
          
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <h3 className="text-lg font-bold text-yellow-800">Puntuación Media: ⭐ {averageRating}</h3>
            <p className="text-sm text-yellow-600">Basado en {ratings.length} valoraciones</p>
          </div>
        </div>
      </div>

      <hr className="my-10" />

      {/* SECCIÓN DE VALORACIÓN (Requisito) */}
      <section className="mb-10">
        <h3 className="text-2xl font-bold mb-4 text-slate-700">Tu valoración</h3>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map(star => (
            <button 
              key={star} 
              onClick={() => handleAddRating(star)}
              className={`text-3xl transition ${userRating >= star ? 'text-yellow-500 scale-110' : 'text-gray-300'}`}
            >
              ★
            </button>
          ))}
        </div>
      </section>

      {/* SECCIÓN COMENTARIOS (Requisito) */}
      <section>
        <h3 className="text-2xl font-bold mb-4 text-slate-700">Comentarios ({comments.length})</h3>
        
        <form onSubmit={handleAddComment} className="mb-6 flex gap-2">
          <input 
            type="text" 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Escribe tu opinión..."
            className="flex-1 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">
            Enviar
          </button>
        </form>

        <button 
                onClick={addToFavorites}
                className="mt-4 bg-pink-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-pink-700 flex items-center gap-2"
                >
            ❤️ Añadir a Favoritos
        </button>

        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-gray-400 italic">No hay comentarios aún. ¡Sé el primero!</p>
          ) : (
            comments.map((c, i) => (
              <div key={i} className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <p className="text-gray-800">{c.text}</p>
                <span className="text-xs text-gray-400">{c.date}</span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Detail;