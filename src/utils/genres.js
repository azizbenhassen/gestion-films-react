
export const GENRES = [
  "Action",
  "Animation",
  "Aventure",
  "Comédie",
  "Documentaire",
  "Drame",
  "Fantastique",
  "Horreur",
  "Policier",
  "Romance",
  "Science-fiction",
  "Thriller",
];


export function getAllGenres(films) {
  const genresFilms = films.map((film) => film.genre).filter(Boolean);
  return [...new Set([...GENRES, ...genresFilms])].sort((a, b) =>
    a.localeCompare(b, "fr")
  );
}
