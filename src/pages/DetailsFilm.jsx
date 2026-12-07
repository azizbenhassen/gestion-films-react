import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getFilmById } from "../api/filmsApi";
import Affiche from "../components/Affiche";
import BoutonFavori from "../components/BoutonFavori";
import Message from "../components/Message";
import { useFavoris } from "../context/FavorisContext";
import { useFilms } from "../context/FilmsContext";
import { useMessageNavigation } from "../hooks/useMessageNavigation";

function DetailsFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { supprimerFilm } = useFilms();
  const { retirerFavori } = useFavoris();
  const messageConfirmation = useMessageNavigation();

  const [film, setFilm] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [introuvable, setIntrouvable] = useState(false);
  const [erreur, setErreur] = useState(null);
  const [confirmation, setConfirmation] = useState(false);


  useEffect(() => {
    async function charger() {
      setChargement(true);
      setIntrouvable(false);
      setErreur(null);
      try {
        const data = await getFilmById(id);
        setFilm(data);
      } catch (e) {
        if (e.response?.status === 404) {
          setIntrouvable(true);
        } else {
          setErreur("Impossible de charger le film. Vérifiez que l'API est lancée.");
        }
      } finally {
        setChargement(false);
      }
    }
    charger();
  }, [id]);

  async function handleSupprimer() {
    try {
      await supprimerFilm(id);
      retirerFavori(id);
      navigate("/films", {
        state: { message: `Le film « ${film.titre} » a été supprimé.` },
      });
    } catch {
      setErreur("Erreur lors de la suppression.");
      setConfirmation(false);
    }
  }

  if (chargement) return <Message>Chargement...</Message>;

  if (introuvable) {
    return (
      <section className="page-centre">
        <h1>Film introuvable</h1>
        <p>Aucun film ne correspond à l'identifiant {id}.</p>
        <Link to="/films" className="btn btn-principal">Retour à la liste</Link>
      </section>
    );
  }

  if (!film) return <Message type="erreur">{erreur}</Message>;

  return (
    <section>
      <Link to="/films" className="lien-retour">← Retour à la liste</Link>

      {messageConfirmation && <Message type="succes">{messageConfirmation}</Message>}
      {erreur && <Message type="erreur">{erreur}</Message>}

      <div className="details">
        <Affiche src={film.affiche} titre={film.titre} className="details-affiche" />

        <div className="details-infos">
          <div className="details-titre">
            <h1>{film.titre}</h1>
            <BoutonFavori id={film.id} />
          </div>

          <ul className="details-liste">
            <li><strong>Réalisateur :</strong> {film.realisateur}</li>
            <li><strong>Genre :</strong> {film.genre}</li>
            <li><strong>Année de sortie :</strong> {film.annee}</li>
            <li><strong>Durée :</strong> {film.duree} minutes</li>
            <li><strong>Note :</strong> ⭐ {film.note}/10</li>
          </ul>

          {!confirmation ? (
            <div className="actions">
              <Link to={`/films/modifier/${film.id}`} className="btn btn-secondaire">
                Modifier
              </Link>
              <button className="btn btn-danger" onClick={() => setConfirmation(true)}>
                Supprimer
              </button>
            </div>
          ) : (
            // Confirmation avant suppression
            <div className="confirmation">
              <p>Voulez-vous vraiment supprimer « {film.titre} » ?</p>
              <div className="actions">
                <button className="btn btn-danger" onClick={handleSupprimer}>
                  Oui, supprimer
                </button>
                <button className="btn btn-secondaire" onClick={() => setConfirmation(false)}>
                  Annuler
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default DetailsFilm;
