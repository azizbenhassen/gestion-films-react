import { Link } from "react-router-dom";
import FilmCard from "../components/FilmCard";
import Message from "../components/Message";
import { useFavoris } from "../context/FavorisContext";
import { useFilms } from "../context/FilmsContext";


function Favoris() {
  const { films, chargement } = useFilms();
  const { estFavori } = useFavoris();

  const filmsFavoris = films.filter((film) => estFavori(film.id));

  return (
    <section>
      <h1>Mes favoris</h1>

      {chargement && <Message>Chargement...</Message>}

      {!chargement && filmsFavoris.length === 0 && (
        <Message>
          Vous n'avez aucun film favori. Cliquez sur ♡ pour en ajouter.{" "}
          <Link to="/films">Voir les films</Link>
        </Message>
      )}

      <div className="grille-films">
        {filmsFavoris.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </section>
  );
}

export default Favoris;
