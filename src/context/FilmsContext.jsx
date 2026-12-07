import { createContext, useContext, useEffect, useState } from "react";
import { addFilm, deleteFilm, getFilms, updateFilm } from "../api/filmsApi";


const FilmsContext = createContext(null);

export function FilmsProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);


  async function chargerFilms() {
    setChargement(true);
    setErreur(null);
    try {
      const data = await getFilms();
      setFilms(data);
    } catch {
      setErreur(
        "Impossible de charger les films. Vérifiez que l'API est lancée (npm start dans le dossier api-films)."
      );
    } finally {
      setChargement(false);
    }
  }

 
  useEffect(() => {
    chargerFilms();
  }, []);



  async function ajouterFilm(film) {
    const nouveauFilm = await addFilm(film);
    setFilms((anciens) => [...anciens, nouveauFilm]);
    return nouveauFilm;
  }

  async function modifierFilm(id, film) {
    const filmModifie = await updateFilm(id, film);
    setFilms((anciens) =>
      anciens.map((f) => (String(f.id) === String(id) ? filmModifie : f))
    );
    return filmModifie;
  }

  async function supprimerFilm(id) {
    await deleteFilm(id);
    setFilms((anciens) => anciens.filter((f) => String(f.id) !== String(id)));
  }

  const valeur = {
    films,
    chargement,
    erreur,
    chargerFilms,
    ajouterFilm,
    modifierFilm,
    supprimerFilm,
  };

  return <FilmsContext.Provider value={valeur}>{children}</FilmsContext.Provider>;
}

// Hook pour utiliser le context facilement : const { films } = useFilms();
export function useFilms() {
  return useContext(FilmsContext);
}
