/**
 * App.jsx - Composant Principal de l'Application Movie App
 * 
 * Ce composant gère:
 * - L'état global de la liste des films
 * - Les filtres de recherche (titre et note)
 * - L'ajout de nouveaux films
 * - Le rendu des sous-composants Filter et MovieList
 */

import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import "./App.css";
import moviesData from "./data/movies";

function App() {

  // 🎬 Liste des films (correctement initialisée avec le fichier data)
  const [movies, setMovies] = useState(moviesData);

  // 🔎 filtres
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // ➕ nouveau film
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
  });

  // ➕ ajouter un film
  const addMovie = () => {
    if (
      newMovie.title &&
      newMovie.description &&
      newMovie.posterURL &&
      newMovie.rating
    ) {
      setMovies([...movies, newMovie]);

      setNewMovie({
        title: "",
        description: "",
        posterURL: "",
        rating: "",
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
            setNewMovie({
              ...newMovie,
              description: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={(e) =>
            setNewMovie({
              ...newMovie,
              posterURL: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Rating"
          value={newMovie.rating}
          onChange={(e) =>
            setNewMovie({
              ...newMovie,
              rating: Number(e.target.value),
            })
          }
        />

        <button onClick={addMovie}>
          Add Movie
        </button>

      </div>

      {/* MOVIE LIST */}
      <MovieList movies={filteredMovies} />

    </div>
  );
}

export default App;