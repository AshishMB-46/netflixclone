export default function Navbar() {
    return (
      <div className="fixed top-0 w-full flex justify-between p-5 bg-gradient-to-b from-black z-50">
        <h1 className="text-red-600 font-bold text-2xl">NETFLIX</h1>
        <ul className="flex gap-6 text-white">
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>My List</li>
        </ul>
      </div>
    );
  }