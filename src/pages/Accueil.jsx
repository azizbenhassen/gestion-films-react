import { Link } from "react-router-dom";

function Accueil() {
  return (
    <section className="accueil">
      <img src="/logo.svg" alt="Logo CinéThèque" className="accueil-logo" />
      <h1>CinéThèque</h1>
      <p className="accueil-texte">
        Votre catalogue de films en ligne. Consultez les films, recherchez-les par
        titre, filtrez-les par genre, et gérez votre collection : ajout,
        modification et suppression.
      </p>
      <Link to="/films" className="btn btn-principal btn-grand">
        Découvrir les films
      </Link>
    </section>
  );
}

export default Accueil;
