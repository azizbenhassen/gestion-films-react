
function GenreFilter({ genres, valeur, onChange }) {
  return (
    <select
      className="champ"
      value={valeur}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Tous les genres</option>
      {genres.map((genre) => (
        <option key={genre} value={genre}>
          {genre}
        </option>
      ))}
    </select>
  );
}

export default GenreFilter;
