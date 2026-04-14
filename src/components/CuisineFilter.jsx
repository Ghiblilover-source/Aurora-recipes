const CUISINE_FLAGS = {
  Italian: '🇮🇹',
  Japanese: '🇯🇵',
  Mexican: '🇲🇽',
  Indian: '🇮🇳',
  Thai: '🇹🇭',
  French: '🇫🇷',
  Chinese: '🇨🇳',
  Korean: '🇰🇷',
  Greek: '🇬🇷',
  Ethiopian: '🇪🇹',
  Brazilian: '🇧🇷',
  Moroccan: '🇲🇦',
  Vietnamese: '🇻🇳',
  Turkish: '🇹🇷',
  Spanish: '🇪🇸',
};

function CuisineFilter({ cuisines, selected, onToggle }) {
  return (
    <div className="filter-section">
      <h3 className="filter-title">
        World Cuisines
        {selected.length > 0 && <span className="filter-count">{selected.length}</span>}
      </h3>
      <div className="filter-pills cuisine-pills">
        {cuisines.map((cuisine) => (
          <button
            key={cuisine}
            className={`filter-pill cuisine-pill ${selected.includes(cuisine) ? 'active' : ''}`}
            onClick={() => onToggle(cuisine)}
          >
            <span className="pill-emoji">{CUISINE_FLAGS[cuisine]}</span>
            {cuisine}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CuisineFilter;
