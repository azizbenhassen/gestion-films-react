import { useState } from "react";
import { Link } from "react-router-dom";
import FilmCard from "../components/FilmCard";
import GenreFilter from "../components/GenreFilter";
import Message from "../components/Message";
import SearchBar from "../components/SearchBar";
import { useFilms } from "../context/FilmsContext";
import { useMessageNavigation } from "../hooks/useMessageNavigation";
import { getAllGenres } from "../utils/genres";

function ListeFilms() {
  const { films, chargement, erreur, chargerFilms } = useFilms();
  const [recherche, setRecherche] = useState("");
  const [genre, setGenre] = useState("");
  const messageConfirmation = useMessageNavigation();

  
  const filmsFiltres = films.filter((film) => {
    const titreOk = film.titre
      .toLowerCase()
      .includes(recherche.trim().toLowerCase());
    const genreOk = genre === "" || film.genre === genre;
    return titreOk && genreOk;
  });

  return (
    <section>
      <div className="entete-page">
        <h1>Liste des films</h1>
        <Link to="/films/ajouter" className="btn btn-principal">
          + Ajouter un film
        </Link>
      </div>

      {messageConfirmation && <Message type="succes">{messageConfirmation}</Message>}

      <div className="filtres">
        <SearchBar valeur={recherche} onChange={setRecherche} />
        <GenreFilter genres={getAllGenres(films)} valeur={genre} onChange={setGenre} />
      </div>

      {chargement && <Message>Chargement des films...</Message>}

      {erreur && (
        <Message type="erreur">
          {erreur}{" "}
          <button className="btn btn-lien" onClick={chargerFilms}>
            Réessayer
          </button>
        </Message>
      )}

      {!chargement && !erreur && filmsFiltres.length === 0 && (
        <Message>Aucun film ne correspond à votre recherche.</Message>
      )}

      <div className="grille-films">
        {filmsFiltres.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </section>
  );
}

export default ListeFilms;
