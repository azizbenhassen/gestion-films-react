import { createContext, useContext, useEffect, useState } from "react";


const FavorisContext = createContext(null);
const CLE_STORAGE = "favoris";


function lireFavoris() {
  try {
    const sauvegarde = localStorage.getItem(CLE_STORAGE);
    return sauvegarde ? JSON.parse(sauvegarde) : [];
  } catch {
    return [];
  }
}

export function FavorisProvider({ children }) {

  const [favoris, setFavoris] = useState(lireFavoris);


  useEffect(() => {
    localStorage.setItem(CLE_STORAGE, JSON.stringify(favoris));
  }, [favoris]);


  function estFavori(id) {
    return favoris.includes(String(id));
  }

  function basculerFavori(id) {
    const cle = String(id);
    setFavoris((anciens) =>
      anciens.includes(cle)
        ? anciens.filter((f) => f !== cle)
        : [...anciens, cle]
    );
  }

  function retirerFavori(id) {
    setFavoris((anciens) => anciens.filter((f) => f !== String(id)));
  }

  const valeur = { favoris, estFavori, basculerFavori, retirerFavori };

  return (
    <FavorisContext.Provider value={valeur}>{children}</FavorisContext.Provider>
  );
}

export function useFavoris() {
  return useContext(FavorisContext);
}
