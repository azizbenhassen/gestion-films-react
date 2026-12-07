import { Link } from "react-router-dom";
import Affiche from "./Affiche";
import BoutonFavori from "./BoutonFavori";


function FilmCard({ film }) {
  return (
    <article className="film-card">
      <div className="film-card-image">
        <Affiche src={film.affiche} titre={film.titre} />
        <BoutonFavori id={film.id} />
      </div>

      <div className="film-card-contenu">
        <h3>{film.titre}</h3>
        <p className="film-card-infos">
          <span className="tag">{film.genre}</span>
          <span>{film.annee}</span>
        </p>
        <p className="note">⭐ {film.note}/10</p>
        <Link to={`/films/${film.id}`} className="btn btn-principal">
          Voir les détails
        </Link>
      </div>
    </article>
  );
}

export default FilmCard;
