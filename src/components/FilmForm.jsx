import { useState } from "react";
import { useFilms } from "../context/FilmsContext";
import { getAllGenres } from "../utils/genres";
import { validerFilm } from "../utils/validation";
import Affiche from "./Affiche";
import Message from "./Message";

const FILM_VIDE = {
  titre: "",
  realisateur: "",
  genre: "",
  annee: "",
  duree: "",
  note: "",
  affiche: "",
};


function FilmForm({ valeursInitiales, onSubmit, texteBouton }) {
  const { films } = useFilms();
  const genres = getAllGenres(films);

  
  const [valeurs, setValeurs] = useState(() => {
    if (!valeursInitiales) return FILM_VIDE;
    return {
      titre: valeursInitiales.titre ?? "",
      realisateur: valeursInitiales.realisateur ?? "",
      genre: valeursInitiales.genre ?? "",
      annee: String(valeursInitiales.annee ?? ""),
      duree: String(valeursInitiales.duree ?? ""),
      note: String(valeursInitiales.note ?? ""),
      affiche: valeursInitiales.affiche ?? "",
    };
  });
  const [erreurs, setErreurs] = useState({});
  const [dejaSoumis, setDejaSoumis] = useState(false);
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [erreurApi, setErreurApi] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    const nouvellesValeurs = { ...valeurs, [name]: value };
    setValeurs(nouvellesValeurs);

    if (dejaSoumis) {
      setErreurs(validerFilm(nouvellesValeurs));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault(); 
    setDejaSoumis(true);
    setErreurApi(null);

    const erreursTrouvees = validerFilm(valeurs);
    setErreurs(erreursTrouvees);
    if (Object.keys(erreursTrouvees).length > 0) return; 

    
    const film = {
      titre: valeurs.titre.trim(),
      realisateur: valeurs.realisateur.trim(),
      genre: valeurs.genre,
      annee: Number(valeurs.annee),
      duree: Number(valeurs.duree),
      note: Number(valeurs.note),
      affiche: valeurs.affiche.trim(),
    };

    setEnvoiEnCours(true);
    try {
      await onSubmit(film);
    } catch {
      setErreurApi(
        "Erreur lors de l'enregistrement. Vérifiez que l'API est lancée et réessayez."
      );
      setEnvoiEnCours(false);
    }
  }

  
  const erreurChamp = (nom) =>
    erreurs[nom] ? <p className="erreur-champ">{erreurs[nom]}</p> : null;

  const classeChamp = (nom) => (erreurs[nom] ? "champ champ-invalide" : "champ");

  return (
    <form className="formulaire" onSubmit={handleSubmit} noValidate>
      {erreurApi && <Message type="erreur">{erreurApi}</Message>}

      <div className="formulaire-grille">
        <div className="groupe">
          <label htmlFor="titre">Titre *</label>
          <input id="titre" name="titre" className={classeChamp("titre")}
            value={valeurs.titre} onChange={handleChange} />
          {erreurChamp("titre")}
        </div>

        <div className="groupe">
          <label htmlFor="realisateur">Réalisateur *</label>
          <input id="realisateur" name="realisateur" className={classeChamp("realisateur")}
            value={valeurs.realisateur} onChange={handleChange} />
          {erreurChamp("realisateur")}
        </div>

        <div className="groupe">
          <label htmlFor="genre">Genre *</label>
          <select id="genre" name="genre" className={classeChamp("genre")}
            value={valeurs.genre} onChange={handleChange}>
            <option value="">-- Choisir un genre --</option>
            {genres.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          {erreurChamp("genre")}
        </div>

        <div className="groupe">
          <label htmlFor="annee">Année *</label>
          <input id="annee" name="annee" type="number" className={classeChamp("annee")}
            value={valeurs.annee} onChange={handleChange} />
          {erreurChamp("annee")}
        </div>

        <div className="groupe">
          <label htmlFor="duree">Durée (minutes) *</label>
          <input id="duree" name="duree" type="number" className={classeChamp("duree")}
            value={valeurs.duree} onChange={handleChange} />
          {erreurChamp("duree")}
        </div>

        <div className="groupe">
          <label htmlFor="note">Note (0 à 10) *</label>
          <input id="note" name="note" type="number" step="0.1" className={classeChamp("note")}
            value={valeurs.note} onChange={handleChange} />
          {erreurChamp("note")}
        </div>

        <div className="groupe groupe-large">
          <label htmlFor="affiche">Affiche (URL de l'image) *</label>
          <input id="affiche" name="affiche" type="url" placeholder="https://..."
            className={classeChamp("affiche")} value={valeurs.affiche} onChange={handleChange} />
          {erreurChamp("affiche")}
        </div>
      </div>

      {/* Aperçu de l'affiche */}
      {valeurs.affiche && !erreurs.affiche && (
        <div className="apercu">
          <p>Aperçu :</p>
          <Affiche key={valeurs.affiche} src={valeurs.affiche} titre={valeurs.titre || "Aperçu"} />
        </div>
      )}

      <button type="submit" className="btn btn-principal" disabled={envoiEnCours}>
        {envoiEnCours ? "Enregistrement..." : texteBouton}
      </button>
    </form>
  );
}

export default FilmForm;
