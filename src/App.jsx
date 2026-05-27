import { useState } from "react";
import TrailerPlayer from "./components/TrailerPlayer";

function App() {

  const [search, setSearch] = useState("");
  const [movie, setMovie] = useState(null);

  const API_KEY =
    import.meta.env.VITE_OMDB_API_KEY;

  const searchMovie = async () => {

    try {

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&t=${search}`
      );

      const data =
        await response.json();

      if (data.Response === "False") {

        alert("Movie not found");
        return;
      }

      setMovie(data);

    } catch (error) {

      console.log(error);
      alert("Error loading movie");
    }
  };

  return (

    <div className="app">

      <h1>
        Secure Movie Trailer Platform
      </h1>

      <div className="search-box">

        <input
          type="text"
          placeholder="Search movie..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <button onClick={searchMovie}>
          Search
        </button>

      </div>

      {movie && (

        <div className="movie-card">

          <img
            src={movie.Poster}
            alt={movie.Title}
            className="poster"
          />

          <h2>
            {movie.Title}
          </h2>

          <p>
            Genre: {movie.Genre}
          </p>

          <p>
            Rating: {movie.imdbRating}
          </p>

          <p>
            {movie.Plot}
          </p>

          <TrailerPlayer
            trailerURL="https://www.youtube.com/watch?v=zSWdZVtXT7E"
          />

        </div>
      )}

    </div>
  );
}

export default App;