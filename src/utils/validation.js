

export function validerFilm(valeurs) {
  const erreurs = {};
  const anneeActuelle = new Date().getFullYear();

  if (!valeurs.titre.trim()) {
    erreurs.titre = "Le titre est obligatoire.";
  }

  if (!valeurs.realisateur.trim()) {
    erreurs.realisateur = "Le réalisateur est obligatoire.";
  }

  if (!valeurs.genre) {
    erreurs.genre = "Veuillez sélectionner un genre.";
  }

  const annee = Number(valeurs.annee);
  if (
    valeurs.annee === "" ||
    !Number.isInteger(annee) ||
    annee < 1888 ||
    annee > anneeActuelle
  ) {
    erreurs.annee = `L'année doit être un nombre entre 1888 et ${anneeActuelle}.`;
  }

  const duree = Number(valeurs.duree);
  if (valeurs.duree === "" || Number.isNaN(duree) || duree <= 0) {
    erreurs.duree = "La durée doit être un nombre strictement positif.";
  }

  const note = Number(valeurs.note);
  if (valeurs.note === "" || Number.isNaN(note) || note < 0 || note > 10) {
    erreurs.note = "La note doit être comprise entre 0 et 10.";
  }


  return erreurs;
}
