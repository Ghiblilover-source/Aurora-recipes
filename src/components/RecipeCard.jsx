function RecipeCard({ recipe, onClick, onToggleFavorite, isFavorite, delay }) {
  return (
    <div
      className="recipe-card"
      style={{
        '--card-color': recipe.color || '#FF6B6B',
        animationDelay: `${delay}s`,
      }}
      onClick={onClick}
    >
      <div className="card-header" style={{ background: `linear-gradient(135deg, ${recipe.color || '#FF6B6B'}, ${recipe.color || '#FF6B6B'}88)` }}>
        <span className="card-emoji">{recipe.image_emoji}</span>
        <button
          className={`favorite-btn ${isFavorite ? 'is-favorite' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
        >
          {isFavorite ? '❤️' : '🤍'}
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
        <span className="card-category" style={{ backgroundColor: `${recipe.color || '#FF6B6B'}22`, color: recipe.color }}>
          {recipe.category}
        </span>
      </div>
    </div>
  );
}

export default RecipeCard;
