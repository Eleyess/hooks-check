/**
 * movies.js - Données des Films
 * 
 * Contient un tableau des films avec:
 * - id: identifiant unique du film (requis pour le routage)
 * - title: nom du film
 * - description: résumé du film
 * - posterURL: chemin vers l'image d'affiche
 * - rating: note du film (1-10)
 * - trailerSrc: lien d'intégration (embed) YouTube pour l'iframe
 */

const moviesData = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    posterURL: "/shawshank.svg",
    rating: 9.3,
    trailerSrc: "https://www.youtube.com/embed/PLl99DlL6b4"
  },
  {
    id: 2,
    title: "The Godfather",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his youngest son Michael.",
    posterURL: "/godfather.svg",
    rating: 9.2,
    trailerSrc: "https://www.youtube.com/embed/UaVTIH8mujA"
  },
  {
    id: 3,
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
    posterURL: "/darkknight.svg",
    rating: 9.0,
    trailerSrc: "https://www.youtube.com/embed/EXeTwQWrcwY" // 👈 Corrigé en /embed/
  },
  {
    id: 4,
    title: "Pulp Fiction",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    posterURL: "/pulpfiction.svg",
    rating: 8.9,
    trailerSrc: "https://www.youtube.com/embed/s7EdQ4FqbhY" // 👈 Corrigé en /embed/
  },
  {
    id: 5,
    title: "Forrest Gump",
    description: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75.",
    posterURL: "/forrestgump.svg",
    rating: 8.8,
    trailerSrc: "https://www.youtube.com/embed/bLvqoHBptjg" // 👈 Corrigé en /embed/
  }
];

export default moviesData;