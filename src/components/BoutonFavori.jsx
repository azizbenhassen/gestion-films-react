import { useFavoris } from "../context/FavorisContext";


function BoutonFavori({ id }) {
  const { estFavori, basculerFavori } = useFavoris();
  const actif = estFavori(id);

  return (
    <button
      type="button"
      className={actif ? "btn-favori actif" : "btn-favori"}
      onClick={() => basculerFavori(id)}
      title={actif ? "Retirer des favoris" : "Ajouter aux favoris"}
      aria-label={actif ? "Retirer des favoris" : "Ajouter aux favoris"}
    >
      {actif ? "♥" : "♡"}
    </button>
  );
}

export default BoutonFavori;
