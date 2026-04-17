const DIETS = [
  { label: 'Vegan', emoji: '🌱', color: '#34D399' },
  { label: 'Vegetarian', emoji: '🥚', color: '#4ECDC4' },
  { label: 'Gluten-Free', emoji: '🌾', color: '#FB923C' },
  { label: 'Dairy-Free', emoji: '🥛', color: '#60A5FA' },
  { label: 'Nut-Free', emoji: '🥜', color: '#FFE66D' },
  { label: 'Halal', emoji: '☪️', color: '#A78BFA' },
  { label: 'Keto', emoji: '🥓', color: '#FF6B6B' },
  { label: 'Low-Carb', emoji: '📉', color: '#F472B6' },
];

function DietFilter({ selected, onToggle }) {
  return (
    <div className="filter-section">
      <h3 className="filter-title">
        Dietary
        {selected.length > 0 && <span className="filter-count">{selected.length}</span>}
      </h3>
      <div className="filter-pills tag-pills">
        {DIETS.map((diet) => {
          const isActive = selected.includes(diet.label);
          return (
            <button
              key={diet.label}
              className={`filter-pill tag-pill ${isActive ? 'active' : ''}`}
              style={isActive ? { background: diet.color, borderColor: 'transparent', color: '#fff' } : {}}
              onClick={() => onToggle(diet.label)}
            >
              <span className="pill-emoji">{diet.emoji}</span>
              {diet.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default DietFilter;
