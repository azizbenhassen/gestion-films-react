import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page-centre">
      <h1 className="code-404">404</h1>
      <h2>Page introuvable</h2>
      <p>La page que vous cherchez n'existe pas.</p>
      <Link to="/" className="btn btn-principal">Retour à l'accueil</Link>
    </section>
  );
}

export default NotFound;
