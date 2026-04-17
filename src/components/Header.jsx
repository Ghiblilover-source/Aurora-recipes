import { useState, useRef, useEffect } from 'react';
import LevelBadge from './LevelBadge';

function Header({ onShowFavorites, onShowMyRecipes, onShowBin, onShowCart, onShowHome, onAddRecipe, showFavorites, showMyRecipes, showBin, showCart, favoritesCount, myRecipesCount, binCount, cartCount, cookCount }) {
  const isHome = !showFavorites && !showMyRecipes && !showBin && !showCart;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuClick = (action) => {
    setMenuOpen(false);
    action();
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="logo" onClick={onShowHome} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">🍳</span>
          <h1>Aurora Recipes</h1>
          <span className="logo-subtitle">AI-Powered Kitchen</span>
        </div>
        {cookCount !== undefined && <LevelBadge cookCount={cookCount} />}
      </div>
      <div className="header-bottom">
        <nav className="nav">
          <button
            className={`nav-btn ${isHome ? 'active' : ''}`}
            onClick={onShowHome}
          >
            🏠 Home
          </button>
          <button
            className={`nav-btn ${showFavorites ? 'active' : ''}`}
            onClick={onShowFavorites}
          >
            ❤️ Favorites
            {favoritesCount > 0 && <span className="favorites-badge">{favoritesCount}</span>}
          </button>
          <button
            className={`nav-btn ${showCart ? 'active' : ''}`}
            onClick={onShowCart}
          >
            🛒 Cart
            {cartCount > 0 && <span className="favorites-badge">{cartCount}</span>}
          </button>
          <button
            className={`nav-btn ${showMyRecipes ? 'active' : ''}`}
            onClick={onShowMyRecipes}
          >
            📖 My Recipes
            {myRecipesCount > 0 && <span className="favorites-badge">{myRecipesCount}</span>}
          </button>
          <div className="nav-menu-wrapper" ref={menuRef}>
            <button
              className={`nav-btn ${menuOpen || showBin ? 'active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ⋯ More
            </button>
            {menuOpen && (
              <div className="nav-menu">
                <button className="nav-menu-item" onClick={() => handleMenuClick(onAddRecipe)}>
                  ✏️ Add Recipe
                </button>
                <button className="nav-menu-item" onClick={() => handleMenuClick(onShowBin)}>
                  🗑️ Bin
                  {binCount > 0 && <span className="menu-badge">{binCount}</span>}
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
