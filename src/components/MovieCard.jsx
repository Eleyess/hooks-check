/**
 * MovieCard.jsx - Composant Carte de Film
 * 
 * Affiche une seule carte de film avec:
 * - L'affiche du film (image)
 * - Le titre
 * - La description
 * - La note de 1 à 10
 * 
 * Props:
 * - movie: objet contenant {title, description, posterURL, rating}
 */

import React from "react";

function MovieCard({ movie }) {
  return (
    <div className="movieCard">

      <img
        src={movie.posterURL}
        alt={movie.title}
      />

      <h2>{movie.title}</h2>

      <p>{movie.description}</p>

      <h3>⭐ {movie.rating}</h3>

    </div>
  );
}

export default MovieCard;