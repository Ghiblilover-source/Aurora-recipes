import { useState, useEffect, useMemo, useRef } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import CuisineFilter from './components/CuisineFilter';
import TagFilter from './components/TagFilter';
import DietFilter from './components/DietFilter';
import TimeFilter from './components/TimeFilter';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import Favorites from './components/Favorites';
import AddRecipeForm from './components/AddRecipeForm';
import RecycleBin from './components/RecycleBin';
import ConfirmDialog from './components/ConfirmDialog';
import FridgeScan from './components/FridgeScan';
import ShoppingCart from './components/ShoppingCart';
import LevelUpToast from './components/LevelUpToast';
import { getLevel } from './data/levels';
import HARDCODED_RECIPES from './data/recipes';
import './App.css';

const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Soup', 'Salad', 'Appetizer', 'Cocktail', 'Smoothie', 'Hot Drink', 'Juice'];
const CUISINES = [
  'Italian', 'Japanese', 'Mexican', 'Indian', 'Thai',
  'French', 'Chinese', 'Korean', 'Greek', 'Ethiopian',
  'Brazilian', 'Moroccan', 'Vietnamese', 'Turkish', 'Spanish'
];

function App() {
  const [aiRecipes, setAiRecipes] = useState([]);
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiAvailable, setAiAvailable] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedCuisines, setSelectedCuisines] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedDiets, setSelectedDiets] = useState([]);
  const [maxTime, setMaxTime] = useState(180);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeDetail, setRecipeDetail] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('aurora-favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [customRecipes, setCustomRecipes] = useState(() => {
    const saved = localStorage.getItem('aurora-custom-recipes');
    return saved ? JSON.parse(saved) : [];
  });
  const [bin, setBin] = useState(() => {
    const saved = localStorage.getItem('aurora-bin');
    return saved ? JSON.parse(saved) : [];
  });
  const [showFavorites, setShowFavorites] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showMyRecipes, setShowMyRecipes] = useState(false);
  const [showBin, setShowBin] = useState(false);
  const [error, setError] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [showFridgeScan, setShowFridgeScan] = useState(false);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('aurora-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [showCart, setShowCart] = useState(false);
  const [estimatingPrices, setEstimatingPrices] = useState(false);
  const [cookCount, setCookCount] = useState(() => {
    const saved = localStorage.getItem('aurora-cookcount');
    return saved ? Number(saved) : 0;
  });
  const [levelUpLevel, setLevelUpLevel] = useState(null);

  // Check if AI is available on mount
  useEffect(() => {
    fetch('/api/status')
      .then((res) => res.json())
      .then((data) => setAiAvailable(data.aiAvailable))
      .catch(() => setAiAvailable(false));
  }, []);

  useEffect(() => {
    localStorage.setItem('aurora-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('aurora-custom-recipes', JSON.stringify(customRecipes));
  }, [customRecipes]);

  useEffect(() => {
    localStorage.setItem('aurora-bin', JSON.stringify(bin));
  }, [bin]);

  useEffect(() => {
    localStorage.setItem('aurora-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aurora-cookcount', String(cookCount));
  }, [cookCount]);

  const handleMarkAsCooked = () => {
    const prevLevel = getLevel(cookCount);
    const newCount = cookCount + 1;
    const newLevel = getLevel(newCount);
    setCookCount(newCount);
    if (newLevel.title !== prevLevel.title) {
      setLevelUpLevel(newLevel);
    }
  };

  const handleAddToCart = (recipe) => {
    const flatten = (ingredients) => {
      if (!ingredients) return [];
      if (typeof ingredients[0] === 'object') {
        return ingredients.flatMap((g) => g.items);
      }
      return ingredients;
    };
    const items = flatten(recipe.ingredients);
    if (items.length === 0) return;

    setCart((prev) => {
      const next = [...prev];
      items.forEach((name) => {
        const existing = next.find((i) => i.name.toLowerCase() === name.toLowerCase());
        if (existing) {
          if (!existing.fromRecipes.includes(recipe.title)) {
            existing.fromRecipes.push(recipe.title);
          }
        } else {
          next.push({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name,
            price: null,
            fromRecipes: [recipe.title],
            checked: false,
          });
        }
      });
      return next;
    });
  };

  const handleToggleCheck = (id) => {
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, checked: !i.checked } : i));
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const handleClearCart = () => {
    setConfirmAction({
      title: '🛒 Clear the Cart?',
      message: `All ${cart.length} items will be removed from your shopping cart.`,
      confirmLabel: 'Clear Cart',
      onConfirm: () => {
        setCart([]);
        setConfirmAction(null);
      },
    });
  };

  const handleEstimatePrices = async () => {
    setEstimatingPrices(true);
    try {
      const itemsToPrice = cart.filter((i) => !i.price).map((i) => i.name);
      if (itemsToPrice.length === 0) return;
      const res = await fetch('/api/estimate-prices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: itemsToPrice }),
      });
      if (!res.ok) throw new Error('Failed to estimate prices');
      const prices = await res.json();
      setCart((prev) => prev.map((item) => {
        const priceData = prices.find((p) => p.name.toLowerCase() === item.name.toLowerCase());
        return priceData ? { ...item, price: priceData.price } : item;
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setEstimatingPrices(false);
    }
  };

  // Client-side filtering of hardcoded recipes
  const filteredRecipes = useMemo(() => {
    return HARDCODED_RECIPES.filter((recipe) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          recipe.title.toLowerCase().includes(q) ||
          recipe.description.toLowerCase().includes(q) ||
          recipe.cuisine.toLowerCase().includes(q) ||
          recipe.category.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }
      if (selectedCategories.length > 0 && !selectedCategories.includes(recipe.category)) return false;
      if (selectedCuisines.length > 0 && !selectedCuisines.includes(recipe.cuisine)) return false;
      if (selectedTags.length > 0 && !selectedTags.every((tag) => recipe.tags?.includes(tag))) return false;
      if (selectedDiets.length > 0 && !selectedDiets.every((d) => recipe.diet?.includes(d))) return false;
      if (maxTime < 180 && recipe.time > maxTime) return false;
      return true;
    });
  }, [searchQuery, selectedCategories, selectedCuisines, selectedTags, selectedDiets, maxTime]);

  const generateWithAi = async (queryOverride) => {
    setLoadingAi(true);
    setError(null);
    try {
      const res = await fetch('/api/recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryOverride !== undefined ? queryOverride : searchQuery,
          cuisines: selectedCuisines,
          categories: selectedCategories,
          tags: selectedTags,
          diets: selectedDiets,
          maxTime: maxTime < 180 ? maxTime : null,
        }),
      });
      if (!res.ok) throw new Error('Failed to fetch AI recipes');
      const data = await res.json();
      setAiRecipes(data);
    } catch (err) {
      setError('Could not generate AI recipes. Check your API key.');
      console.error(err);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSaveCustomRecipe = (recipe) => {
    setCustomRecipes((prev) => [...prev, recipe]);
    setShowAddForm(false);
  };

  const handleDeleteCustomRecipe = (recipeId) => {
    const recipe = customRecipes.find((r) => r.id === recipeId);
    setConfirmAction({
      title: '\u{1F5D1}\uFE0F Move to Bin?',
      message: `Are you sure you want to delete "${recipe?.title}"? You can restore it from the Bin later.`,
      confirmLabel: 'Move to Bin',
      onConfirm: () => {
        if (recipe) {
          setBin((prev) => [...prev, { ...recipe, deletedAt: Date.now() }]);
        }
        setCustomRecipes((prev) => prev.filter((r) => r.id !== recipeId));
        setConfirmAction(null);
      },
    });
  };

  const handleRestoreRecipe = (recipeId) => {
    const recipe = bin.find((r) => r.id === recipeId);
    if (recipe) {
      const { deletedAt, ...restored } = recipe;
      setCustomRecipes((prev) => [...prev, restored]);
    }
    setBin((prev) => prev.filter((r) => r.id !== recipeId));
  };

  const handlePermanentDelete = (recipeId) => {
    const recipe = bin.find((r) => r.id === recipeId);
    setConfirmAction({
      title: '\u26A0\uFE0F Delete permanently?',
      message: `"${recipe?.title}" will be gone forever. This cannot be undone.`,
      confirmLabel: 'Delete Forever',
      onConfirm: () => {
        setBin((prev) => prev.filter((r) => r.id !== recipeId));
        setConfirmAction(null);
      },
    });
  };

  const handleEmptyBin = () => {
    setConfirmAction({
      title: '\u26A0\uFE0F Empty the Bin?',
      message: `All ${bin.length} recipe(s) will be permanently deleted. This cannot be undone.`,
      confirmLabel: 'Empty Bin',
      onConfirm: () => {
        setBin([]);
        setConfirmAction(null);
      },
    });
  };

  const viewRecipeDetail = (recipe) => {
    // For hardcoded/custom recipes that already have full data, show directly
    if (recipe.ingredients || recipe.steps || recipe.isCustom) {
      setSelectedRecipe(recipe);
      setRecipeDetail(recipe);
      return;
    }
    // For recipes without full detail, try AI if available, otherwise show what we have
    if (aiAvailable) {
      fetchRecipeDetail(recipe);
    } else {
      setSelectedRecipe(recipe);
      setRecipeDetail(recipe);
    }
  };

  const fetchRecipeDetail = async (recipe) => {
    setSelectedRecipe(recipe);
    setLoadingDetail(true);
    try {
      const res = await fetch('/api/recipe-detail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: recipe.title,
          cuisine: recipe.cuisine,
          category: recipe.category,
        }),
      });
      if (!res.ok) throw new Error('Failed to fetch recipe detail');
      const data = await res.json();
      setRecipeDetail(data);
    } catch (err) {
      // Fallback to showing what we have
      setRecipeDetail(recipe);
      console.error(err);
    } finally {
      setLoadingDetail(false);
    }
  };

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.title === recipe.title);
      if (exists) return prev.filter((f) => f.title !== recipe.title);
      return [...prev, recipe];
    });
  };

  const isFavorite = (recipe) => {
    return favorites.some((f) => f.title === recipe.title);
  };


  const handleSearch = (query) => {
    setSearchQuery(query);
    setAiRecipes([]);
    if (aiAvailable) {
      generateWithAi(query);
    }
  };

  const handleToggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setAiRecipes([]);
  };

  const handleToggleCuisine = (cuisine) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
    setAiRecipes([]);
  };

  const handleToggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setAiRecipes([]);
  };

  const handleToggleDiet = (diet) => {
    setSelectedDiets((prev) =>
      prev.includes(diet) ? prev.filter((d) => d !== diet) : [...prev, diet]
    );
    setAiRecipes([]);
  };

  const handleMaxTimeChange = (time) => {
    setMaxTime(time);
    setAiRecipes([]);
  };

  return (
    <div className="app">
      <Header
        onShowFavorites={() => { setShowFavorites(true); setShowMyRecipes(false); setShowBin(false); setShowCart(false); setSelectedRecipe(null); setRecipeDetail(null); }}
        onShowMyRecipes={() => { setShowMyRecipes(true); setShowFavorites(false); setShowBin(false); setShowCart(false); setSelectedRecipe(null); setRecipeDetail(null); }}
        onShowBin={() => { setShowBin(true); setShowFavorites(false); setShowMyRecipes(false); setShowCart(false); setSelectedRecipe(null); setRecipeDetail(null); }}
        onShowCart={() => { setShowCart(true); setShowBin(false); setShowFavorites(false); setShowMyRecipes(false); setSelectedRecipe(null); setRecipeDetail(null); }}
        onShowHome={() => { setShowFavorites(false); setShowMyRecipes(false); setShowBin(false); setShowCart(false); setSelectedRecipe(null); setRecipeDetail(null); }}
        onAddRecipe={() => setShowAddForm(true)}
        showFavorites={showFavorites}
        showMyRecipes={showMyRecipes}
        showBin={showBin}
        showCart={showCart}
        favoritesCount={favorites.length}
        myRecipesCount={customRecipes.length}
        binCount={bin.length}
        cartCount={cart.length}
        cookCount={cookCount}
      />

      {levelUpLevel && (
        <LevelUpToast level={levelUpLevel} onClose={() => setLevelUpLevel(null)} />
      )}

      {confirmAction && (
        <ConfirmDialog
          title={confirmAction.title}
          message={confirmAction.message}
          confirmLabel={confirmAction.confirmLabel}
          onConfirm={confirmAction.onConfirm}
          onCancel={() => setConfirmAction(null)}
        />
      )}

      {showFridgeScan && (
        <FridgeScan
          onRecipesGenerated={(recipes) => setAiRecipes(recipes)}
          onClose={() => setShowFridgeScan(false)}
        />
      )}

      {showAddForm && (
        <AddRecipeForm
          onSave={handleSaveCustomRecipe}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {selectedRecipe && recipeDetail ? (
        <RecipeDetail
          recipe={recipeDetail}
          onBack={() => { setSelectedRecipe(null); setRecipeDetail(null); }}
          onToggleFavorite={() => toggleFavorite(recipeDetail)}
          isFavorite={isFavorite(recipeDetail)}
          onAddToCart={handleAddToCart}
          onMarkAsCooked={handleMarkAsCooked}
        />
      ) : selectedRecipe ? (
        <div className="loading-detail">
          <div className="loader" />
          <p>Generating recipe details...</p>
        </div>
      ) : showMyRecipes ? (
        <div className="my-recipes-page">
          <div className="my-recipes-header">
            <h2>📖 My Recipes</h2>
            <button className="add-recipe-btn" onClick={() => setShowAddForm(true)}>
              + Add Recipe
            </button>
          </div>
          {customRecipes.length === 0 ? (
            <div className="favorites-empty">
              <span className="empty-icon">📝</span>
              <h2>No recipes yet</h2>
              <p>Add your own recipes to build your personal cookbook!</p>
              <button className="add-recipe-btn" style={{ marginTop: '16px' }} onClick={() => setShowAddForm(true)}>
                + Add Your First Recipe
              </button>
            </div>
          ) : (
            <div className="recipes-grid">
              {customRecipes.map((recipe, index) => (
                <div key={recipe.id} className="recipe-card-wrapper">
                  <RecipeCard
                    recipe={recipe}
                    onClick={() => viewRecipeDetail(recipe)}
                    onToggleFavorite={() => toggleFavorite(recipe)}
                    isFavorite={isFavorite(recipe)}
                    delay={index * 0.1}
                  />
                  <button
                    className="delete-recipe-btn"
                    onClick={() => handleDeleteCustomRecipe(recipe.id)}
                    title="Delete recipe"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : showFavorites ? (
        <Favorites
          favorites={favorites}
          onSelectRecipe={viewRecipeDetail}
          onToggleFavorite={toggleFavorite}
        />
      ) : showBin ? (
        <RecycleBin
          bin={bin}
          onRestore={handleRestoreRecipe}
          onPermanentDelete={handlePermanentDelete}
          onEmptyBin={handleEmptyBin}
        />
      ) : showCart ? (
        <ShoppingCart
          items={cart}
          onToggleCheck={handleToggleCheck}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          aiAvailable={aiAvailable}
          onEstimatePrices={handleEstimatePrices}
          estimating={estimatingPrices}
        />
      ) : (
        <main className="main-content">
          <div className="search-row">
            <SearchBar onSearch={handleSearch} />
            {aiAvailable && (
              <button className="fridge-scan-trigger" onClick={() => setShowFridgeScan(true)}>
                📸 Scan Fridge
              </button>
            )}
          </div>

          <div className="filters-collapse">
            <button
              className="filters-toggle"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <span>🎛️ Filters</span>
              {(selectedCategories.length + selectedCuisines.length + selectedTags.length + selectedDiets.length + (maxTime < 180 ? 1 : 0)) > 0 && (
                <span className="filters-active-count">
                  {selectedCategories.length + selectedCuisines.length + selectedTags.length + selectedDiets.length + (maxTime < 180 ? 1 : 0)} active
                </span>
              )}
              <span className={`filters-chevron ${filtersOpen ? 'open' : ''}`}>▾</span>
            </button>
            {filtersOpen && (
              <div className="filters-body">
                <CategoryFilter
                  categories={CATEGORIES}
                  selected={selectedCategories}
                  onToggle={handleToggleCategory}
                />
                <CuisineFilter
                  cuisines={CUISINES}
                  selected={selectedCuisines}
                  onToggle={handleToggleCuisine}
                />
                <TagFilter
                  selected={selectedTags}
                  onToggle={handleToggleTag}
                />
                <DietFilter
                  selected={selectedDiets}
                  onToggle={handleToggleDiet}
                />
                <TimeFilter
                  maxTime={maxTime}
                  onChange={handleMaxTimeChange}
                />
              </div>
            )}
          </div>

          {error && <div className="error-message">{error}</div>}

          {/* AI results show first when available */}
          {aiAvailable && (loadingAi || aiRecipes.length > 0) && (
            <div className="recipes-section ai-results-section">
              <div className="recipes-section-header">
                <h2>✨ AI Results</h2>
                <button
                  className="generate-ai-btn"
                  onClick={generateWithAi}
                  disabled={loadingAi}
                >
                  {loadingAi ? 'Generating...' : '🤖 Regenerate'}
                </button>
              </div>
              {loadingAi ? (
                <div className="loading-container">
                  <div className="loader" />
                  <p>Chef Claude is cooking up recipes...</p>
                </div>
              ) : (
                <div className="recipes-grid">
                  {aiRecipes.map((recipe, index) => (
                    <RecipeCard
                      key={`ai-${recipe.id || index}`}
                      recipe={recipe}
                      onClick={() => viewRecipeDetail(recipe)}
                      onToggleFavorite={() => toggleFavorite(recipe)}
                      isFavorite={isFavorite(recipe)}
                      delay={index * 0.1}
                    />
                  ))}
                </div>
              )}
            </div>
          )}


          <div className="recipes-section">
            <div className="recipes-section-header">
              <h2>🍽️ Recipes ({filteredRecipes.length})</h2>
            </div>
            {filteredRecipes.length === 0 ? (
              <div className="no-results">
                <span>🔍</span>
                <p>No recipes match your filters. Try different combinations!</p>
              </div>
            ) : (
              <div className="recipes-grid">
                {filteredRecipes.map((recipe, index) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onClick={() => viewRecipeDetail(recipe)}
                    onToggleFavorite={() => toggleFavorite(recipe)}
                    isFavorite={isFavorite(recipe)}
                    delay={index * 0.05}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
