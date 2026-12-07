import { useState } from "react";

function Affiche({ src, titre, className = "" }) {
  const [erreurImage, setErreurImage] = useState(false);

  if (!src || erreurImage) {
    return (
      <div className={`affiche affiche-vide ${className}`}>
        <span>🎬</span>
        <small>{titre}</small>
      </div>
    );
  }

  return (
    <img
      className={`affiche ${className}`}
      src={src}
      alt={`Affiche de ${titre}`}
      onError={() => setErreurImage(true)}
    />
  );
}

export default Affiche;
