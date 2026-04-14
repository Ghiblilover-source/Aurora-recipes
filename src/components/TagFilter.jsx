const TAGS = [
  { label: 'Hot', emoji: '🔥', color: '#FF6B6B' },
  { label: 'Cold', emoji: '🧊', color: '#60A5FA' },
  { label: 'Spicy', emoji: '🌶️', color: '#FB923C' },
  { label: 'Sweet', emoji: '🍯', color: '#FFE66D' },
  { label: 'Healthy', emoji: '💚', color: '#34D399' },
  { label: 'Quick', emoji: '⚡', color: '#A78BFA' },
  { label: 'Comfort', emoji: '🛋️', color: '#F472B6' },
  { label: 'Light', emoji: '🥬', color: '#4ECDC4' },
];

function TagFilter({ selected, onToggle }) {
  return (
    <div className="filter-section">
      <h3 className="filter-title">Tags</h3>
      <div className="filter-pills tag-pills">
        {TAGS.map((tag) => {
          const isActive = selected.includes(tag.label);
          return (
            <button
              key={tag.label}
              className={`filter-pill tag-pill ${isActive ? 'active' : ''}`}
              style={isActive ? { background: tag.color, borderColor: 'transparent', color: '#fff' } : {}}
              onClick={() => onToggle(tag.label)}
            >
              <span className="pill-emoji">{tag.emoji}</span>
              {tag.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TagFilter;
