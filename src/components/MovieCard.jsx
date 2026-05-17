/**
 * MovieCard.jsx - Composant Carte de Film
 */

import React from "react";
import { Link } from "react-router-dom"; // 👈 Import indispensable pour naviguer

function MovieCard({ movie }) {
  return (
    // 👈 On enveloppe la div avec un composant Link pointant vers l'ID du film
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="movieCard" style={{ cursor: "pointer" }}>

        <img
          src={movie.posterURL}
          alt={movie.title}
        />

        <h2>{movie.title}</h2>

        <p>{movie.description}</p>

        <h3>⭐ {movie.rating}</h3>

      </div>
    </Link>
  );
}

export default MovieCard;