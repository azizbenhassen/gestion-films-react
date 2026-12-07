
function SearchBar({ valeur, onChange }) {
  return (
    <input
      type="search"
      className="champ"
      placeholder="Rechercher un film par titre..."
      value={valeur}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchBar;
