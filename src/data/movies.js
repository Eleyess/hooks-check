/**
 * movies.js - Données des Films
 * 
 * Contient un tableau des films avec:
 * - title: nom du film
 * - description: résumé du film
 * - posterURL: chemin vers l'image d'affiche
 * - rating: note du film (1-10)
 */

const moviesData = [
  {
    title: "The Shawshank Redemption",
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    posterURL: "/shawshank.svg",
    rating: 9.3
  },
  {
    title: "The Godfather",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his youngest son Michael.",
    posterURL: "/godfather.svg",
    rating: 9.2
  },
  {
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
    posterURL: "/darkknight.svg",
    rating: 9.0
  },
  {
    title: "Pulp Fiction",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    posterURL: "/pulpfiction.svg",
    rating: 8.9
  },
  {
    title: "Forrest Gump",
    description: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75.",
    posterURL: "/forrestgump.svg",
    rating: 8.8
  }
];

export default moviesData;
