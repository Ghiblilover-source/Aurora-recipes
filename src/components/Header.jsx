function Header({ onShowFavorites, onShowMyRecipes, onShowBin, onShowHome, onAddRecipe, showFavorites, showMyRecipes, showBin, favoritesCount, myRecipesCount, binCount }) {
  const isHome = !showFavorites && !showMyRecipes && !showBin;

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo" onClick={onShowHome} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">🍳</span>
          <h1>Aurora Recipes</h1>
          <span className="logo-subtitle">AI-Powered Kitchen</span>
        </div>
        <nav className="nav">
          <button
            className={`nav-btn ${isHome ? 'active' : ''}`}
            onClick={onShowHome}
          >
            🏠 Home
          </button>
          <button
            className={`nav-btn ${showMyRecipes ? 'active' : ''}`}
            onClick={onShowMyRecipes}
          >
            📖 My Recipes
            {myRecipesCount > 0 && (
              <span className="favorites-badge">{myRecipesCount}</span>
            )}
          </button>
          <button
            className={`nav-btn ${showFavorites ? 'active' : ''}`}
            onClick={onShowFavorites}
          >
            ❤️ Favorites
            {favoritesCount > 0 && (
              <span className="favorites-badge">{favoritesCount}</span>
            )}
          </button>
          <button
            className={`nav-btn bin-nav-btn ${showBin ? 'active' : ''}`}
            onClick={onShowBin}
          >
            🗑️ Bin
            {binCount > 0 && (
              <span className="favorites-badge">{binCount}</span>
            )}
          </button>
          <button className="nav-btn add-btn" onClick={onAddRecipe}>
            ✏️ Add Recipe
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
