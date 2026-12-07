import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getFilmById } from "../api/filmsApi";
import FilmForm from "../components/FilmForm";
import Message from "../components/Message";
import { useFilms } from "../context/FilmsContext";

function ModifierFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { modifierFilm } = useFilms();

  const [film, setFilm] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [introuvable, setIntrouvable] = useState(false);
  const [erreur, setErreur] = useState(null);


  useEffect(() => {
    async function charger() {
      setChargement(true);
      try {
        setFilm(await getFilmById(id));
      } catch (e) {
        if (e.response?.status === 404) setIntrouvable(true);
        else setErreur("Impossible de charger le film. Vérifiez que l'API est lancée.");
      } finally {
        setChargement(false);
      }
    }
    charger();
  }, [id]);

  async function handleModification(filmModifie) {
    await modifierFilm(id, { ...filmModifie, id: film.id }); 
    navigate(`/films/${id}`, {
      state: { message: "Le film a été modifié avec succès." },
    });
  }

  if (chargement) return <Message>Chargement...</Message>;

  if (introuvable) {
    return (
      <section className="page-centre">
        <h1>Film introuvable</h1>
        <Link to="/films" className="btn btn-principal">Retour à la liste</Link>
      </section>
    );
  }

  if (erreur) return <Message type="erreur">{erreur}</Message>;

  return (
    <section>
      <Link to={`/films/${id}`} className="lien-retour">← Retour aux détails</Link>
      <h1>Modifier « {film.titre} »</h1>
      <FilmForm
        valeursInitiales={film}
        onSubmit={handleModification}
        texteBouton="Enregistrer les modifications"
      />
    </section>
  );
}

export default ModifierFilm;
