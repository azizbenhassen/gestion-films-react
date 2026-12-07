import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import AjouterFilm from "./pages/AjouterFilm";
import DetailsFilm from "./pages/DetailsFilm";
import Favoris from "./pages/Favoris";
import ListeFilms from "./pages/ListeFilms";
import ModifierFilm from "./pages/ModifierFilm";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />
      <main className="conteneur">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/films" element={<ListeFilms />} />
          {}
          <Route path="/films/ajouter" element={<AjouterFilm />} />
          <Route path="/films/modifier/:id" element={<ModifierFilm />} />
          <Route path="/films/:id" element={<DetailsFilm />} />
          <Route path="/favoris" element={<Favoris />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        Mini-projet React - Gestion des films
      </footer>
    </>
  );
}

export default App;
