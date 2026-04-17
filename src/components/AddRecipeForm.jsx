import { useState } from 'react';

const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Soup', 'Salad', 'Appetizer', 'Cocktail', 'Smoothie', 'Hot Drink', 'Juice'];
const CUISINES = [
  'Italian', 'Japanese', 'Mexican', 'Indian', 'Thai',
  'French', 'Chinese', 'Korean', 'Greek', 'Ethiopian',
  'Brazilian', 'Moroccan', 'Vietnamese', 'Turkish', 'Spanish', 'Other'
];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const COLORS = [
  { label: 'Red', value: '#FF6B6B' },
  { label: 'Orange', value: '#FB923C' },
  { label: 'Yellow', value: '#FFE66D' },
  { label: 'Green', value: '#34D399' },
  { label: 'Teal', value: '#4ECDC4' },
  { label: 'Blue', value: '#60A5FA' },
  { label: 'Purple', value: '#A78BFA' },
  { label: 'Pink', value: '#F472B6' },
  { label: 'Brown', value: '#B45309' },
];
const FOOD_EMOJIS = [
  '🍝', '🍕', '🍔', '🌮', '🍣', '🍜', '🥘', '🍛', '🥗', '🍲',
  '🥞', '🧇', '🥪', '🌯', '🧆', '🥙', '🍰', '🧁', '🍩', '🍪',
  '🍹', '🥤', '☕', '🧃', '🍵', '🥣', '🍗', '🥩', '🍤', '🥟',
];

function AddRecipeForm({ onSave, onCancel }) {
  const [recipe, setRecipe] = useState({
    title: '',
    cuisine: 'Italian',
    category: 'Dinner',
    image_emoji: '🍝',
    time: 30,
    cookTime: 30,
    servings: 4,
    difficulty: 'Medium',
    description: '',
    color: '#FF6B6B',
    ingredients: [''],
    steps: [''],
    tips: [''],
  });

  const update = (field, value) => {
    setRecipe((prev) => ({ ...prev, [field]: value }));
  };

  const updateListItem = (field, index, value) => {
    setRecipe((prev) => {
      const list = [...prev[field]];
      list[index] = value;
      return { ...prev, [field]: list };
    });
  };

  const addListItem = (field) => {
    setRecipe((prev) => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  const removeListItem = (field, index) => {
    setRecipe((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!recipe.title.trim()) return;

    const saved = {
      ...recipe,
      id: Date.now(),
      isCustom: true,
      ingredients: recipe.ingredients.filter((i) => i.trim()),
      steps: recipe.steps.filter((s) => s.trim()),
      tips: recipe.tips.filter((t) => t.trim()),
    };
    onSave(saved);
  };

  return (
    <div className="add-recipe-overlay">
      <form className="add-recipe-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <h2>📝 Add Your Recipe</h2>
          <button type="button" className="form-close" onClick={onCancel}>✕</button>
        </div>

        <div className="form-body">
          {/* Basic Info */}
          <div className="form-section">
            <h3>Basic Info</h3>
            <div className="form-row">
              <label className="form-field full">
                <span>Recipe Title</span>
                <input
                  type="text"
                  value={recipe.title}
                  onChange={(e) => update('title', e.target.value)}
                  placeholder="e.g. Grandma's Pasta Carbonara"
                  required
                />
              </label>
            </div>
            <div className="form-row">
              <label className="form-field">
                <span>Description</span>
                <textarea
                  value={recipe.description}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder="A short description of your recipe..."
                  rows={2}
                />
              </label>
            </div>
            <div className="form-row three-col">
              <label className="form-field">
                <span>Category</span>
                <select value={recipe.category} onChange={(e) => update('category', e.target.value)}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label className="form-field">
                <span>Cuisine</span>
                <select value={recipe.cuisine} onChange={(e) => update('cuisine', e.target.value)}>
                  {CUISINES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label className="form-field">
                <span>Difficulty</span>
                <select value={recipe.difficulty} onChange={(e) => update('difficulty', e.target.value)}>
                  {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </label>
            </div>
            <div className="form-row three-col">
              <label className="form-field">
                <span>Total Time (min)</span>
                <input
                  type="number"
                  min="1"
                  value={recipe.time}
                  onChange={(e) => update('time', parseInt(e.target.value) || 0)}
                />
              </label>
              <label className="form-field">
                <span>Cook Time (min)</span>
                <input
                  type="number"
                  min="1"
                  value={recipe.cookTime}
                  onChange={(e) => update('cookTime', parseInt(e.target.value) || 0)}
                />
              </label>
              <label className="form-field">
                <span>Servings</span>
                <input
                  type="number"
                  min="1"
                  value={recipe.servings}
                  onChange={(e) => update('servings', parseInt(e.target.value) || 0)}
                />
              </label>
            </div>
            <div className="form-row">
              <div className="form-field">
                <span>Color</span>
                <div className="color-picker">
                  {COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      className={`color-swatch ${recipe.color === c.value ? 'active' : ''}`}
                      style={{ background: c.value }}
                      onClick={() => update('color', c.value)}
                      title={c.label}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="form-field">
              <span>Icon</span>
              <div className="emoji-picker">
                {FOOD_EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    className={`emoji-option ${recipe.image_emoji === emoji ? 'active' : ''}`}
                    onClick={() => update('image_emoji', emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="form-section">
            <h3>🧾 Ingredients</h3>
            {recipe.ingredients.map((item, i) => (
              <div key={i} className="list-input-row">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => updateListItem('ingredients', i, e.target.value)}
                  placeholder={`Ingredient ${i + 1} (e.g. 200g pasta)`}
                />
                {recipe.ingredients.length > 1 && (
                  <button type="button" className="remove-btn" onClick={() => removeListItem('ingredients', i)}>✕</button>
                )}
              </div>
            ))}
            <button type="button" className="add-list-btn" onClick={() => addListItem('ingredients')}>
              + Add Ingredient
            </button>
          </div>

          {/* Steps */}
          <div className="form-section">
            <h3>👩‍🍳 Steps</h3>
            {recipe.steps.map((item, i) => (
              <div key={i} className="list-input-row">
                <span className="step-label">{i + 1}.</span>
                <textarea
                  value={item}
                  onChange={(e) => updateListItem('steps', i, e.target.value)}
                  placeholder={`Step ${i + 1}`}
                  rows={2}
                />
                {recipe.steps.length > 1 && (
                  <button type="button" className="remove-btn" onClick={() => removeListItem('steps', i)}>✕</button>
                )}
              </div>
            ))}
            <button type="button" className="add-list-btn" onClick={() => addListItem('steps')}>
              + Add Step
            </button>
          </div>

          {/* Tips */}
          <div className="form-section">
            <h3>💡 Tips (optional)</h3>
            {recipe.tips.map((item, i) => (
              <div key={i} className="list-input-row">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => updateListItem('tips', i, e.target.value)}
                  placeholder={`Tip ${i + 1}`}
                />
                {recipe.tips.length > 1 && (
                  <button type="button" className="remove-btn" onClick={() => removeListItem('tips', i)}>✕</button>
                )}
              </div>
            ))}
            <button type="button" className="add-list-btn" onClick={() => addListItem('tips')}>
              + Add Tip
            </button>
          </div>
        </div>

        <div className="form-footer">
          <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
          <button type="submit" className="save-btn">Save Recipe</button>
        </div>
      </form>
    </div>
  );
}

export default AddRecipeForm;
