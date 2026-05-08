/**
 * MovieList.jsx - Composant Liste de Films
 * 
 * Affiche une grille/liste de cartes de films.
 * Utilise la méthode map() pour itérer sur le tableau des films.
 * 
 * Props:
 * - movies: tableau des films à afficher
 */

import React from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <div className="movieList">

      {movies.map((movie, index) => (
        <MovieCard movie={movie} key={index} />
      ))}

    </div>
  );
}

export default MovieList;