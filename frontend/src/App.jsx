import Banner from "./component/Banner";
import Navbar from "./component/Navbar";
import Row from "./component/Row";


function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Banner />

      {/* FIXED endpoints with & instead of ? */}
      <Row title="Netflix Originals" endpoint="/discover/tv?with_networks=213" isLarge />
      <Row title="Trending Now" endpoint="/trending/all/week?" />
      <Row title="Top Rated" endpoint="/movie/top_rated?" />
      <Row title="Action Movies" endpoint="/discover/movie?with_genres=28" />
      <Row title="Comedy Movies" endpoint="/discover/movie?with_genres=35" />
      <Row title="Horror Movies" endpoint="/discover/movie?with_genres=27" />
      <Row title="Romance Movies" endpoint="/discover/movie?with_genres=10749" />
      <Row title="Documentaries" endpoint="/discover/movie?with_genres=99" />
    </div>
  );
}

export default App;
