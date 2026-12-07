import { useNavigate } from "react-router-dom";
import FilmForm from "../components/FilmForm";
import { useFilms } from "../context/FilmsContext";

function AjouterFilm() {
  const { ajouterFilm } = useFilms();
  const navigate = useNavigate();

 
  async function handleAjout(film) {
    await ajouterFilm(film); 
    navigate("/films", {
      state: { message: `Le film « ${film.titre} » a été ajouté avec succès.` },
    });
  }

  return (
    <section>
      <h1>Ajouter un film</h1>
      <FilmForm onSubmit={handleAjout} texteBouton="Ajouter le film" />
    </section>
  );
}

export default AjouterFilm;
