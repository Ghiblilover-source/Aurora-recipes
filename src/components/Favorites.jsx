function Favorites({ favorites, onSelectRecipe, onToggleFavorite }) {
  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <span className="empty-icon">💔</span>
        <h2>No favorites yet</h2>
        <p>Start exploring recipes and save the ones you love!</p>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <h2 className="favorites-title">❤️ Your Favorite Recipes</h2>
      <div className="recipes-grid">
        {favorites.map((recipe, index) => (
          <div
            key={index}
            className="recipe-card"
            style={{
              '--card-color': recipe.color || '#FF6B6B',
              animationDelay: `${index * 0.1}s`,
            }}
            onClick={() => onSelectRecipe(recipe)}
          >
            <div className="card-header" style={{ background: `linear-gradient(135deg, ${recipe.color || '#FF6B6B'}, ${recipe.color || '#FF6B6B'}88)` }}>
              <span className="card-emoji">{recipe.image_emoji}</span>
              <button
                className="favorite-btn is-favorite"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(recipe);
                }}
              >
                ❤️
              </button>
            </div>
            <div className="card-body">
              <h3 className="card-title">{recipe.title}</h3>
              <p className="card-description">{recipe.description}</p>
              <div className="card-meta">
                <span className="meta-item">🕒 {recipe.time} min</span>
                {recipe.cookTime !== undefined && recipe.cookTime !== recipe.time && (
                  <span className="meta-item">🔥 {recipe.cookTime} min</span>
                )}
                <span className="meta-item">📊 {recipe.difficulty}</span>
                <span className="meta-item cuisine-tag">{recipe.cuisine}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
