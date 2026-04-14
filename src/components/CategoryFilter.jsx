const CATEGORY_EMOJIS = {
  Breakfast: '🥞',
  Lunch: '🥪',
  Dinner: '🍝',
  Dessert: '🍰',
  Snack: '🍿',
  Soup: '🍲',
  Salad: '🥗',
  Appetizer: '🧆',
  Cocktail: '🍹',
  Smoothie: '🥤',
  'Hot Drink': '☕',
  Juice: '🧃',
};

function CategoryFilter({ categories, selected, onToggle }) {
  return (
    <div className="filter-section">
      <h3 className="filter-title">
        Categories
        {selected.length > 0 && <span className="filter-count">{selected.length}</span>}
      </h3>
      <div className="filter-pills">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-pill ${selected.includes(category) ? 'active' : ''}`}
            onClick={() => onToggle(category)}
          >
            <span className="pill-emoji">{CATEGORY_EMOJIS[category]}</span>
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
