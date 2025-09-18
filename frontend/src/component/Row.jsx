import { useState, useEffect } from "react";
import MovieModal from "./MovieModal";

const base_url = "https://image.tmdb.org/t/p/w500/";

function Row({ title, endpoint, isLarge }) {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3${endpoint}&api_key=${API_KEY}&language=en-US`)
      .then((res) => res.json())
      .then((data) => setMovies(data.results || []))
      .catch((err) => console.error("Fetch error:", err));
  }, [endpoint, API_KEY]);

  return (
    <div className="text-white ml-5">
      <h2 className="font-semibold text-xl my-3">{title}</h2>
      <div className="flex overflow-x-scroll scrollbar-hide gap-3 p-2">
        {movies.length > 0 ? (
          movies.map(
            (movie) =>
              ((isLarge && movie.poster_path) || (!isLarge && movie.backdrop_path)) && (
                <img
                  key={movie.id}
                  onClick={() => setSelectedMovie(movie)}
                  className={`cursor-pointer object-cover rounded-md transition-transform hover:scale-105 ${
                    isLarge ? "h-64" : "h-40"
                  }`}
                  src={`${base_url}${isLarge ? movie.poster_path : movie.backdrop_path}`}
                  alt={movie.name || movie.title}
                />
              )
          )
        ) : (
          <p>No data available</p>
        )}
      </div>

      {/* Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default Row;
