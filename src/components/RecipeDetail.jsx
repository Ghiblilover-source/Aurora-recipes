function RecipeDetail({ recipe, onBack, onToggleFavorite, isFavorite, onStartTimer }) {
  if (!recipe) return null;

  const exportAsText = () => {
    let text = `${recipe.title}\n`;
    text += `${'='.repeat(recipe.title.length)}\n\n`;
    text += `${recipe.description}\n\n`;
    text += `Cuisine: ${recipe.cuisine}\n`;
    text += `Category: ${recipe.category}\n`;
    text += `Difficulty: ${recipe.difficulty}\n`;
    text += `Time: ${recipe.time} minutes\n`;
    if (recipe.servings) text += `Servings: ${recipe.servings}\n`;
    text += '\n';

    if (recipe.ingredients?.length) {
      text += `INGREDIENTS\n${'-'.repeat(11)}\n`;
      recipe.ingredients.forEach((ing) => { text += `- ${ing}\n`; });
      text += '\n';
    }

    if (recipe.steps?.length) {
      text += `INSTRUCTIONS\n${'-'.repeat(12)}\n`;
      recipe.steps.forEach((step, i) => { text += `${i + 1}. ${step}\n\n`; });
    }

    if (recipe.nutrition) {
      text += `NUTRITION\n${'-'.repeat(9)}\n`;
      text += `Calories: ${recipe.nutrition.calories}\n`;
      text += `Protein: ${recipe.nutrition.protein}\n`;
      text += `Carbs: ${recipe.nutrition.carbs}\n`;
      text += `Fat: ${recipe.nutrition.fat}\n\n`;
    }

    if (recipe.tips?.length) {
      text += `TIPS\n${'-'.repeat(4)}\n`;
      recipe.tips.forEach((tip) => { text += `* ${tip}\n`; });
      text += '\n';
    }

    text += '---\nExported from Aurora Recipes\n';

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${recipe.title.replace(/[^a-zA-Z0-9 ]/g, '').replace(/\s+/g, '-').toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="recipe-detail">
      <button className="back-btn" onClick={onBack}>
        ← Back to Recipes
      </button>

      <div className="detail-hero" style={{ background: `linear-gradient(135deg, ${recipe.color || '#FF6B6B'}, ${recipe.color || '#FF6B6B'}88)` }}>
        <span className="detail-emoji">{recipe.image_emoji}</span>
        <div className="detail-hero-info">
          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>
          <div className="detail-meta">
            <span>🕒 {recipe.time} min</span>
            <span>🍽️ {recipe.servings} servings</span>
            <span>📊 {recipe.difficulty}</span>
            <span>🌍 {recipe.cuisine}</span>
          </div>
          <div className="detail-actions">
            <button
              className={`action-btn ${isFavorite ? 'is-favorite' : ''}`}
              onClick={onToggleFavorite}
            >
              {isFavorite ? '❤️ Saved' : '🤍 Save'}
            </button>
            <button
              className="action-btn timer-btn"
              onClick={() => onStartTimer(recipe.time)}
            >
              ⏱️ Start Timer ({recipe.time} min)
            </button>
            <button
              className="action-btn export-btn"
              onClick={exportAsText}
            >
              📄 Export
            </button>
          </div>
        </div>
      </div>

      <div className="detail-content">
        <div className="detail-grid">
          <div className="detail-section ingredients-section">
            <h2>🧾 Ingredients</h2>
            <ul className="ingredients-list">
              {recipe.ingredients?.map((ingredient, i) => (
                <li key={i} className="ingredient-item">
                  <span className="ingredient-check">○</span>
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-section steps-section">
            <h2>👩‍🍳 Instructions</h2>
            <ol className="steps-list">
              {recipe.steps?.map((step, i) => (
                <li key={i} className="step-item">
                  <span className="step-number">{i + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {recipe.nutrition && (
          <div className="detail-section nutrition-section">
            <h2>📊 Nutrition Info</h2>
            <div className="nutrition-grid">
              <div className="nutrition-card" style={{ borderColor: '#FF6B6B' }}>
                <span className="nutrition-label">Calories</span>
                <span className="nutrition-value">{recipe.nutrition.calories}</span>
              </div>
              <div className="nutrition-card" style={{ borderColor: '#4ECDC4' }}>
                <span className="nutrition-label">Protein</span>
                <span className="nutrition-value">{recipe.nutrition.protein}</span>
              </div>
              <div className="nutrition-card" style={{ borderColor: '#FFE66D' }}>
                <span className="nutrition-label">Carbs</span>
                <span className="nutrition-value">{recipe.nutrition.carbs}</span>
              </div>
              <div className="nutrition-card" style={{ borderColor: '#A78BFA' }}>
                <span className="nutrition-label">Fat</span>
                <span className="nutrition-value">{recipe.nutrition.fat}</span>
              </div>
            </div>
          </div>
        )}

        {recipe.tips && (
          <div className="detail-section tips-section">
            <h2>💡 Chef Tips</h2>
            <div className="tips-list">
              {recipe.tips.map((tip, i) => (
                <div key={i} className="tip-card">
                  <span className="tip-icon">✨</span>
                  <p>{tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default RecipeDetail;
