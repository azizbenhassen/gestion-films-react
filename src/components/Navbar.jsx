import { Link, NavLink } from "react-router-dom";
import { useFavoris } from "../context/FavorisContext";

function Navbar() {
  const { favoris } = useFavoris();

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        <img src="/logo.svg" alt="Logo CinéThèque" />
        <span>CinéThèque</span>
      </Link>

      <nav className="navbar-liens">
        {/* NavLink ajoute automatiquement la classe "active" sur la page courante */}
        <NavLink to="/" end>
          Accueil
        </NavLink>
        <NavLink to="/films" end>
          Films
        </NavLink>
        <NavLink to="/films/ajouter">Ajouter</NavLink>
        <NavLink to="/favoris">
          Favoris <span className="badge">{favoris.length}</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
