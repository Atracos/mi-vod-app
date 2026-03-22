import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { movies } from '../data/movies';

export default function Detail() {
  const { id } = useParams();
  const movieId = parseInt(id);
  const movie = movies.find((m) => m.id === movieId);

  // Estados
  const [isFav, setIsFav] = useState(false);
  const [userRating, setUserRating] = useState(0); // El voto definitivo guardado
  const [selectedRating, setSelectedRating] = useState(0); // El voto temporal al tocar las estrellas
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  // 1. AL CARGAR LA PÁGINA
  useEffect(() => {
    const savedFavs = JSON.parse(localStorage.getItem('favorites')) || [];
    setIsFav(savedFavs.includes(movieId));

    const savedRatings = JSON.parse(localStorage.getItem('ratings')) || {};
    if (savedRatings[movieId]) {
      setUserRating(savedRatings[movieId]);
      setSelectedRating(savedRatings[movieId]); // Para que las estrellas aparezcan pintadas
    }

    const savedComments = JSON.parse(localStorage.getItem('comments')) || {};
    if (savedComments[movieId]) setComments(savedComments[movieId]);
  }, [movieId]);

  // 2. FAVORITOS
  const toggleFavorite = () => {
    const savedFavs = JSON.parse(localStorage.getItem('favorites')) || [];
    let newFavs = isFav ? savedFavs.filter((favId) => favId !== movieId) : [...savedFavs, movieId];
    localStorage.setItem('favorites', JSON.stringify(newFavs));
    setIsFav(!isFav);
  };

  // 3. VOTAR (Solo se guarda al darle a Aceptar)
  const confirmRating = () => {
    const savedRatings = JSON.parse(localStorage.getItem('ratings')) || {};
    savedRatings[movieId] = selectedRating;
    localStorage.setItem('ratings', JSON.stringify(savedRatings));
    setUserRating(selectedRating); // Esto actualiza la media
  };

  // 4. AÑADIR COMENTARIO
  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const updatedComments = [...comments, newComment];
    setComments(updatedComments);

    const savedAllComments = JSON.parse(localStorage.getItem('comments')) || {};
    savedAllComments[movieId] = updatedComments;
    localStorage.setItem('comments', JSON.stringify(savedAllComments));
    setNewComment("");
  };

  if (!movie) return <div className="p-10 text-center text-2xl font-bold">Película no encontrada 🎬</div>;

  // CÁLCULO DE LA MEDIA DINÁMICA
  // Simulamos que la película ya tenía 5 votos para que la media sea realista.
  // Si el usuario ha votado, sumamos su nota y dividimos entre 6.
  // Es una simulación ya que no va a haber más de un usuario verdaderamente, en el caso contrario cambiaríamos la lógica
  const currentAverage = userRating > 0 
    ? ((movie.rating * 5 + userRating) / 6).toFixed(1) 
    : movie.rating;

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <Link to="/" className="text-blue-600 font-medium hover:underline mb-8 inline-block">
        &larr; Volver al catálogo
      </Link>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 mb-8 flex flex-col md:flex-row">
        <img src={movie.image} alt={movie.title} className="w-full md:w-2/5 object-cover" />
        
        <div className="p-8 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-4xl font-black text-slate-900">{movie.title}</h1>
            <div className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-lg font-black text-xl shadow-sm border border-yellow-200">
              ⭐ {currentAverage}
            </div>
          </div>
          
          <p className="text-gray-500 font-bold text-lg mb-6 uppercase tracking-wider">{movie.category}</p>
          <p className="text-gray-700 text-lg mb-8 leading-relaxed">{movie.description}</p>

          <div className="mt-auto space-y-6">
            <button 
              onClick={toggleFavorite}
              className={`px-6 py-4 rounded-xl font-bold w-full md:w-auto transition shadow-sm ${
                isFav ? 'bg-red-50 text-red-600 border-2 border-red-200 hover:bg-red-100' : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {isFav ? '❤️ Quitar de Favoritos' : '🤍 Añadir a Favoritos'}
            </button>

            {/* SISTEMA DE VOTACIÓN CON BOTÓN ACEPTAR */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <p className="font-bold text-slate-800 mb-3">Valorar película:</p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setSelectedRating(star)}
                      className={`text-4xl transition transform hover:scale-110 ${
                        selectedRating >= star ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-200'
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>

                {/* Aparece el botón si seleccionas una nota diferente a la que ya tenías guardada */}
                {selectedRating > 0 && selectedRating !== userRating && (
                  <button 
                    onClick={confirmRating}
                    className="bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition shadow-sm"
                  >
                    Aceptar
                  </button>
                )}
              </div>
              
              {userRating > 0 && selectedRating === userRating && (
                <p className="text-sm text-green-600 font-bold mt-3">
                  ✓ Tu voto de {userRating} estrellas ha sido registrado y añadido a la media.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN DE COMENTARIOS */}
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Comentarios 💬</h3>
        <form onSubmit={handleAddComment} className="mb-8">
          <textarea 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="¿Qué te ha parecido la película?"
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4 resize-none h-24"
          ></textarea>
          <button type="submit" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition">
            Publicar Comentario
          </button>
        </form>
        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-gray-500 italic">No hay comentarios todavía. ¡Sé el primero!</p>
          ) : (
            comments.map((c, index) => (
              <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <p className="text-gray-800">{c}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}