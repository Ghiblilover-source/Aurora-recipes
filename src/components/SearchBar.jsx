import { useState, useRef, useEffect } from 'react';

const SUGGESTIONS = [
  { emoji: '🔥', label: 'Popular', items: ['Pasta Carbonara', 'Chicken Tikka Masala', 'Sushi Rolls', 'Tacos', 'Pad Thai', 'Ramen'] },
  { emoji: '🥩', label: 'Protein', items: ['Chicken', 'Beef', 'Salmon', 'Tofu', 'Shrimp', 'Lamb'] },
  { emoji: '🥬', label: 'Veggie', items: ['Vegetarian', 'Vegan', 'Salad', 'Stir-fry Vegetables', 'Mushroom'] },
  { emoji: '🍝', label: 'Comfort', items: ['Mac and Cheese', 'Pizza', 'Burger', 'Fried Rice', 'Lasagna'] },
  { emoji: '🍰', label: 'Sweet', items: ['Chocolate Cake', 'Pancakes', 'Cookies', 'Tiramisu', 'Ice Cream'] },
  { emoji: '🍹', label: 'Drinks', items: ['Smoothie', 'Mojito', 'Latte', 'Fresh Juice', 'Milkshake'] },
  { emoji: '⚡', label: 'Quick', items: ['15-minute meals', 'Easy dinner', 'No-cook', 'One-pot', '5-ingredient'] },
];

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState(SUGGESTIONS);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setFilteredSuggestions(SUGGESTIONS);
      return;
    }
    const q = query.toLowerCase();
    const filtered = SUGGESTIONS
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.toLowerCase().includes(q)),
      }))
      .filter((group) => group.items.length > 0);
    setFilteredSuggestions(filtered);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
    setShowDropdown(false);
  };

  const handleSelect = (item) => {
    setQuery(item);
    onSearch(item);
    setShowDropdown(false);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} ref={wrapperRef}>
      <div className={`search-input-wrapper ${showDropdown ? 'dropdown-open' : ''}`}>
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search for any recipe... (e.g., pasta, curry, cake)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowDropdown(true)}
          className="search-input"
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </div>
      {showDropdown && (
        <div className="search-dropdown">
          {filteredSuggestions.length === 0 ? (
            <div className="dropdown-empty">No suggestions found — hit Search to ask Chef Claude!</div>
          ) : (
            filteredSuggestions.map((group) => (
              <div key={group.label} className="dropdown-group">
                <div className="dropdown-group-label">
                  <span>{group.emoji}</span> {group.label}
                </div>
                <div className="dropdown-items">
                  {group.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="dropdown-item"
                      onClick={() => handleSelect(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </form>
  );
}

export default SearchBar;
