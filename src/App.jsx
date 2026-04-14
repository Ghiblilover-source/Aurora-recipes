import { useState, useEffect, useMemo, useRef } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import CuisineFilter from './components/CuisineFilter';
import TagFilter from './components/TagFilter';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import CookingTimer from './components/CookingTimer';
import Favorites from './components/Favorites';
import AddRecipeForm from './components/AddRecipeForm';
import RecycleBin from './components/RecycleBin';
import ConfirmDialog from './components/ConfirmDialog';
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
  const [showTimer, setShowTimer] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(0);
  const [error, setError] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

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
      return true;
    });
  }, [searchQuery, selectedCategories, selectedCuisines, selectedTags]);

  const generateWithAi = async () => {
    setLoadingAi(true);
    setError(null);
    try {
      const res = await fetch('/api/recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: searchQuery,
          cuisines: selectedCuisines,
          categories: selectedCategories,
          tags: selectedTags,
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

  const startTimer = (minutes) => {
    setTimerMinutes(minutes);
    setShowTimer(true);
  };

  const pendingAiSearch = useRef(false);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setAiRecipes([]);
    if (query && aiAvailable) {
      pendingAiSearch.current = true;
    }
  };

  // Auto-trigger AI search when query changes and AI is available
  useEffect(() => {
    if (pendingAiSearch.current) {
      pendingAiSearch.current = false;
      generateWithAi();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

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

  return (
    <div className="app">
      <Header
        onShowFavorites={() => { setShowFavorites(true); setShowMyRecipes(false); setShowBin(false); setSelectedRecipe(null); setRecipeDetail(null); }}
        onShowMyRecipes={() => { setShowMyRecipes(true); setShowFavorites(false); setShowBin(false); setSelectedRecipe(null); setRecipeDetail(null); }}
        onShowBin={() => { setShowBin(true); setShowFavorites(false); setShowMyRecipes(false); setSelectedRecipe(null); setRecipeDetail(null); }}
        onShowHome={() => { setShowFavorites(false); setShowMyRecipes(false); setShowBin(false); setSelectedRecipe(null); setRecipeDetail(null); }}
        onAddRecipe={() => setShowAddForm(true)}
        showFavorites={showFavorites}
        showMyRecipes={showMyRecipes}
        showBin={showBin}
        favoritesCount={favorites.length}
        myRecipesCount={customRecipes.length}
        binCount={bin.length}
      />

      {confirmAction && (
        <ConfirmDialog
          title={confirmAction.title}
          message={confirmAction.message}
          confirmLabel={confirmAction.confirmLabel}
          onConfirm={confirmAction.onConfirm}
          onCancel={() => setConfirmAction(null)}
        />
      )}

      {showAddForm && (
        <AddRecipeForm
          onSave={handleSaveCustomRecipe}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {showTimer && (
        <CookingTimer
          minutes={timerMinutes}
          onClose={() => setShowTimer(false)}
        />
      )}

      {selectedRecipe && recipeDetail ? (
        <RecipeDetail
          recipe={recipeDetail}
          onBack={() => { setSelectedRecipe(null); setRecipeDetail(null); }}
          onToggleFavorite={() => toggleFavorite(recipeDetail)}
          isFavorite={isFavorite(recipeDetail)}
          onStartTimer={startTimer}
          loading={loadingDetail}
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
      ) : (
        <main className="main-content">
          <SearchBar onSearch={handleSearch} />

          <div className="filters-collapse">
            <button
              className="filters-toggle"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <span>🎛️ Filters</span>
              {(selectedCategories.length + selectedCuisines.length + selectedTags.length) > 0 && (
                <span className="filters-active-count">
                  {selectedCategories.length + selectedCuisines.length + selectedTags.length} active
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

          {/* Generate AI button when no AI results yet */}
          {aiAvailable && !loadingAi && aiRecipes.length === 0 && (
            <div className="ai-prompt-bar">
              <span>✨ Want AI-generated recipes?</span>
              <button
                className="generate-ai-btn"
                onClick={generateWithAi}
              >
                🤖 Generate with AI
              </button>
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
