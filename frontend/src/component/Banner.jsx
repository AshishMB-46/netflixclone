import { useEffect, useState } from "react";

const base_url = "https://image.tmdb.org/t/p/original/";

export default function Banner() {
  const [movie, setMovie] = useState(null);
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_networks=213`
      );
      const data = await response.json();
      setMovie(data.results[Math.floor(Math.random() * data.results.length)]);
    }
    fetchData();
  }, [API_KEY]);

  return (
    <header
      className="relative h-[500px] text-white object-contain"
      style={{
        backgroundSize: "cover",
        backgroundImage: `url(${base_url}${movie?.backdrop_path})`,
        backgroundPosition: "center center",
      }}
    >
      <div className="absolute top-40 left-10 max-w-xl">
        <h1 className="text-5xl font-bold">{movie?.title || movie?.name}</h1>
        <p className="w-96 mt-4 text-sm">{movie?.overview}</p>
        <div className="mt-4 flex gap-3">
          <button className="bg-white text-black px-6 py-2 rounded">Play</button>
          <button className="bg-gray-700 px-6 py-2 rounded">My List</button>
        </div>
      </div>
      <div className="absolute bottom-0 h-32 w-full bg-gradient-to-t from-black" />
    </header>
  );
}
  