/**
 * Filter.jsx - Composant Filtres
 * 
 * Fournit deux champs de filtrage:
 * 1. Filtre par titre (texte)
 * 2. Filtre par note minimale (nombre)
 * 
 * Props (callbacks):
 * - setTitleFilter: fonction pour mettre à jour le filtre de titre
 * - setRatingFilter: fonction pour mettre à jour le filtre de note
 */

import React from "react";

function Filter({
  setTitleFilter,
  setRatingFilter,
}) {
  return (
    <div className="filter">

      <input
        type="text"
        placeholder="Search by title"
        onChange={(e) =>
          setTitleFilter(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Minimum rating"
        onChange={(e) =>
          setRatingFilter(Number(e.target.value))
        }
      />

    </div>
  );
}

export default Filter;