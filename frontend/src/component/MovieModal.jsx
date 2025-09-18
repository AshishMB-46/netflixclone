export default function MovieModal({ movie, onClose }) {
    if (!movie) return null;
  
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
        <div className="bg-gray-900 text-white rounded-lg w-11/12 md:w-2/3 lg:w-1/2 max-h-[90vh] overflow-y-auto p-6 relative">
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-400 hover:text-white text-2xl"
          >
            ✕
          </button>
  
          {/* Poster */}
          {movie.backdrop_path && (
            <img
              src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`}
              alt={movie.title || movie.name}
              className="w-full rounded-lg mb-4"
            />
          )}
  
          {/* Title */}
          <h2 className="text-2xl font-bold mb-2">
            {movie.title || movie.name}
          </h2>
  
          {/* Info */}
          <p className="text-sm text-gray-400 mb-2">
            Release Date: {movie.release_date || movie.first_air_date || "N/A"}
          </p>
          <p className="text-sm text-gray-400 mb-4">
            Rating: {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
          </p>
  
          {/* Overview */}
          <p className="text-sm leading-relaxed">{movie.overview || "No description available."}</p>
        </div>
      </div>
    );
  }
  