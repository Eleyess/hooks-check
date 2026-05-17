/**
 * App.jsx - Composant Principal de l'Application Movie App
 */

import React, { useState } from "react";
import { Routes, Route } from "react-router-dom"; // 👈 Ajout des imports pour le routage
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import MovieDetails from "./components/MovieDetails"; // 👈 Import de ta nouvelle page
import "./App.css";
import moviesData from "./data/movies";

function App() {

  // 🎬 Liste des films (correctement initialisée avec le fichier data)
  const [movies, setMovies] = useState(moviesData);

  // 🔎 filtres
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // ➕ nouveau film (Ajout du champ trailerSrc pour le formulaire)
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
    trailerSrc: "", // 👈 Ajouté pour intégrer l'URL embed YouTube
  });

  // ➕ ajouter un film
  const addMovie = () => {
    if (
      newMovie.title &&
      newMovie.description &&
      newMovie.posterURL &&
      newMovie.rating &&
      newMovie.trailerSrc // 👈 Vérification du trailer
    ) {
      // On crée le nouveau film en lui injectant un ID unique
      const movieWithId = {
        ...newMovie,
        id: Date.now() // 👈 Génère un ID unique automatique (ex: 17163829102)
      };

      setMovies([...movies, movieWithId]);

      // Réinitialisation du formulaire
      setNewMovie({
        title: "",
        description: "",
        posterURL: "",
        rating: "",
        trailerSrc: "",
      });
    }
  };

  // 🔎 filtrage
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
    movie.rating >= ratingFilter
  );

  return (
    <div className="App">
      <h1>🎬 Movie App</h1>

      <Routes>
        {/* 🏠 ROUTE PRINCIPALE : Filtres + Formulaire + Liste */}
        <Route path="/" element={
          <>
            {/* FILTER */}
            <Filter
              setTitleFilter={setTitleFilter}
              setRatingFilter={setRatingFilter}
            />

            {/* ADD MOVIE FORM */}
            <div className="addMovie">
              <input
                type="text"
                placeholder="Title"
                value={newMovie.title}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, title: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Description"
                value={newMovie.description}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, description: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Poster URL"
                value={newMovie.posterURL}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, posterURL: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Trailer Embed URL (YouTube)"
                value={newMovie.trailerSrc}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, trailerSrc: e.target.value })
                }
              />

              <input
                type="number"
                placeholder="Rating"
                value={newMovie.rating}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, rating: Number(e.target.value) })
                }
              />

              <button onClick={addMovie}>
                Add Movie
              </button>
            </div>

            {/* MOVIE LIST */}
            <MovieList movies={filteredMovies} />
          </>
        } />

        {/* 🎬 ROUTE DÉTAILS : Page dynamique pour la description et le trailer */}
        <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;