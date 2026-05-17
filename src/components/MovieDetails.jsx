import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieDetails = ({ movies }) => {
  // 1. On récupère l'ID du film depuis l'URL de la page
  const { id } = useParams();
  const navigate = useNavigate();

  // 2. On cherche le film correspondant dans notre tableau de données
  const movie = movies.find((m) => m.id === parseInt(id));

  // 3. Sécurité : Si le film n'existe pas ou l'ID est faux
  if (!movie) {
    return (
      <div style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>
        <h2>Film introuvable !</h2>
        <button onClick={() => navigate('/')}>Retour à l'accueil</button>
      </div>
    );
  }

  // 4. L'affichage JSX de la page de détails
  return (
    <div style={{ padding: '40px', color: 'white', maxWidth: '960px', margin: '0 auto' }}>
      
      {/* Bouton de retour à la page d'accueil */}
      <button 
        onClick={() => navigate('/')} 
        style={{
          padding: '10px 20px',
          marginBottom: '30px',
          backgroundColor: '#e50914',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        ← Retour à l'accueil
      </button>

      {/* Titre et Note globale */}
      <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{movie.title}</h1>
      <p style={{ color: '#f5c518', fontSize: '1.2rem', marginBottom: '20px' }}>
        ⭐ {movie.rating} / 10
      </p>

      {/* Description du film */}
      <h3 style={{ borderBottom: '1px solid #444', paddingBottom: '10px' }}>Synopsis</h3>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#ccc', marginBottom: '40px' }}>
        {movie.description}
      </p>
      
      {/* Section Bande-annonce (Trailer) */}
      <h3 style={{ marginBottom: '20px' }}>Bande-Annonce</h3>
      <div style={{ position: 'relative', overflow: 'hidden', paddingTop: '56.25%' }}>
        <iframe
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none'
          }}
          src={movie.trailerSrc}
          title={`${movie.title} Official Trailer`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>

    </div>
  );
};

export default MovieDetails;