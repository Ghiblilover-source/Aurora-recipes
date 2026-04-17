import { useState, useEffect, useRef } from 'react';

function InlineTimer({ minutes, label, autoStart, onClose }) {
  const [timeLeft, setTimeLeft] = useState(minutes * 60);
  const [isRunning, setIsRunning] = useState(!!autoStart);
  const [alarmPlaying, setAlarmPlaying] = useState(false);
  const alarmDismissedRef = useRef(false);
  const intervalRef = useRef(null);
  const alarmIntervalRef = useRef(null);
  const audioCtxRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  const playBeep = () => {
    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      for (let i = 0; i < 4; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = i % 2 === 0 ? 880 : 660;
        gain.gain.value = 0.5;
        osc.start(ctx.currentTime + i * 0.25);
        osc.stop(ctx.currentTime + i * 0.25 + 0.15);
      }
    } catch {
      // Audio not available
    }
  };

  useEffect(() => {
    if (timeLeft === 0 && !alarmPlaying && !alarmDismissedRef.current) {
      setAlarmPlaying(true);
      playBeep();
      alarmIntervalRef.current = setInterval(playBeep, 2000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  useEffect(() => {
    return () => {
      clearInterval(alarmIntervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  const dismissAlarm = () => {
    alarmDismissedRef.current = true;
    setAlarmPlaying(false);
    clearInterval(alarmIntervalRef.current);
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const progress = 1 - timeLeft / (minutes * 60);

  return (
    <div className={`inline-timer ${alarmPlaying ? 'alarm-active' : ''}`}>
      <div className="inline-timer-header">
        <h3>⏱️ {label || 'Timer'}</h3>
        <button className="inline-timer-close" onClick={() => { dismissAlarm(); onClose(); }}>✕</button>
      </div>
      <div className="inline-timer-body">
        <div className="inline-timer-circle">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" fill="none" stroke="#e0e0e0" strokeWidth="5" />
            <circle
              cx="50" cy="50" r="44"
              fill="none"
              stroke="url(#inlineTimerGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 44}`}
              strokeDashoffset={`${2 * Math.PI * 44 * (1 - progress)}`}
              transform="rotate(-90 50 50)"
            />
            <defs>
              <linearGradient id="inlineTimerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF6B6B" />
                <stop offset="50%" stopColor="#FFE66D" />
                <stop offset="100%" stopColor="#4ECDC4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="inline-timer-display">
            {timeLeft === 0 ? (
              <span className="inline-timer-done">Done! 🎉</span>
            ) : (
              <span className="inline-timer-time">
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </span>
            )}
          </div>
        </div>
        <div className="inline-timer-controls">
          {alarmPlaying ? (
            <button className="timer-control-btn alarm-dismiss-btn" onClick={dismissAlarm}>
              🔔 Dismiss Alarm
            </button>
          ) : (
            <>
              <button className="timer-control-btn" onClick={() => setIsRunning(!isRunning)}>
                {isRunning ? '⏸ Pause' : '▶ Resume'}
              </button>
              <button className="timer-control-btn" onClick={() => { setTimeLeft(minutes * 60); setIsRunning(true); setAlarmPlaying(false); alarmDismissedRef.current = false; }}>
                🔄 Reset
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function formatNumber(n) {
  if (Number.isInteger(n)) return String(n);
  // Common fractions
  const rounded = Math.round(n * 100) / 100;
  const fractions = [
    [0.125, '⅛'], [0.25, '¼'], [0.333, '⅓'], [0.5, '½'],
    [0.667, '⅔'], [0.75, '¾'],
  ];
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const match = fractions.find(([val]) => Math.abs(frac - val) < 0.05);
  if (match) return whole > 0 ? `${whole}${match[1]}` : match[1];
  return rounded.toFixed(1).replace(/\.0$/, '');
}

function scaleIngredient(text, ratio) {
  // Match: integer, decimal, or fraction (possibly mixed like "1 1/2")
  return text.replace(/(\d+\s+\d+\/\d+|\d+\/\d+|\d+\.?\d*|\.\d+)/, (match) => {
    let value;
    if (match.includes('/') && match.includes(' ')) {
      const [whole, frac] = match.split(' ');
      const [n, d] = frac.split('/').map(Number);
      value = Number(whole) + n / d;
    } else if (match.includes('/')) {
      const [n, d] = match.split('/').map(Number);
      value = n / d;
    } else {
      value = Number(match);
    }
    return formatNumber(value * ratio);
  });
}

function RecipeDetail({ recipe, onBack, onToggleFavorite, isFavorite, onAddToCart, onMarkAsCooked }) {
  const [addedToCart, setAddedToCart] = useState(false);
  const [cooked, setCooked] = useState(false);
  const [showTimers, setShowTimers] = useState(false);
  const [customMinutes, setCustomMinutes] = useState('');
  const originalServings = recipe.servings || 4;
  const [servings, setServings] = useState(originalServings);
  const ratio = servings / originalServings;

  const scaleItem = (item) => ratio === 1 ? item : scaleIngredient(item, ratio);

  if (!recipe) return null;

  const exportAsText = () => {
    let text = `${recipe.title}\n`;
    text += `${'='.repeat(recipe.title.length)}\n\n`;
    text += `${recipe.description}\n\n`;
    text += `Cuisine: ${recipe.cuisine}\n`;
    text += `Category: ${recipe.category}\n`;
    text += `Difficulty: ${recipe.difficulty}\n`;
    text += `Total time: ${recipe.time} minutes\n`;
    if (recipe.cookTime) text += `Cooking time: ${recipe.cookTime} minutes\n`;
    if (recipe.servings) text += `Servings: ${recipe.servings}\n`;
    text += '\n';

    if (recipe.ingredients?.length) {
      text += `INGREDIENTS\n${'-'.repeat(11)}\n`;
      const isGrouped = typeof recipe.ingredients[0] === 'object';
      if (isGrouped) {
        recipe.ingredients.forEach((group) => {
          if (group.group) text += `\n${group.group}:\n`;
          group.items.forEach((item) => { text += `- ${item}\n`; });
        });
      } else {
        recipe.ingredients.forEach((ing) => { text += `- ${ing}\n`; });
      }
      text += '\n';
    }

    if (recipe.steps?.length) {
      text += `INSTRUCTIONS\n${'-'.repeat(12)}\n`;
      recipe.steps.forEach((step, i) => { text += `${i + 1}. ${step}\n\n`; });
    }

    if (recipe.nutrition) {
      text += `NUTRITION (per serving${recipe.nutrition.servingSize ? ` ≈ ${recipe.nutrition.servingSize}` : ''})\n${'-'.repeat(9)}\n`;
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
            <span>🕒 Total: {recipe.time} min</span>
            {recipe.cookTime && recipe.cookTime !== recipe.time && (
              <span>🔥 Cooking: {recipe.cookTime} min</span>
            )}
            <span>📊 {recipe.difficulty}</span>
            <span>🌍 {recipe.cuisine}</span>
          </div>
          <div className="servings-slider-wrapper">
            <div className="servings-slider-label">
              <span>🍽️ Servings</span>
              <span className="servings-value">{servings}</span>
            </div>
            <div className="servings-slider-controls">
              <button className="servings-btn" onClick={() => setServings(Math.max(1, servings - 1))}>−</button>
              <input
                type="range"
                min="1"
                max="100"
                value={servings}
                onChange={(e) => setServings(Number(e.target.value))}
                className="servings-slider"
              />
              <button className="servings-btn" onClick={() => setServings(servings + 1)}>+</button>
            </div>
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
              onClick={() => setShowTimers(!showTimers)}
            >
              {showTimers ? '⏱️ Hide Timers' : `⏱️ Start Timers`}
            </button>
            <button
              className="action-btn export-btn"
              onClick={exportAsText}
            >
              📄 Export
            </button>
            {onAddToCart && (
              <button
                className={`action-btn cart-btn ${addedToCart ? 'added' : ''}`}
                onClick={() => {
                  onAddToCart(recipe);
                  setAddedToCart(true);
                  setTimeout(() => setAddedToCart(false), 2000);
                }}
              >
                {addedToCart ? '✓ Added!' : '🛒 Add to Cart'}
              </button>
            )}
            {onMarkAsCooked && (
              <button
                className={`action-btn cooked-btn ${cooked ? 'cooked' : ''}`}
                onClick={() => {
                  if (cooked) return;
                  onMarkAsCooked(recipe);
                  setCooked(true);
                }}
                disabled={cooked}
              >
                {cooked ? '🎉 Cooked!' : '👨‍🍳 I Made This!'}
              </button>
            )}
          </div>
        </div>
      </div>

      {showTimers && (
        <div className="timers-row">
          <InlineTimer
            key="cooking"
            label="Cooking Time"
            minutes={recipe.cookTime || recipe.time}
            autoStart
            onClose={() => setShowTimers(false)}
          />
          <div className="custom-timer-wrapper">
            {customMinutes ? (
              <InlineTimer
                key={`custom-${customMinutes}`}
                label="Custom Timer"
                minutes={Number(customMinutes)}
                autoStart
                onClose={() => setCustomMinutes('')}
              />
            ) : (
              <div className="custom-timer-setup">
                <h3>⏱️ Custom Timer</h3>
                <p>Set your own timer</p>
                <div className="custom-timer-input">
                  <input
                    type="number"
                    min="1"
                    placeholder="Minutes"
                    onChange={(e) => {}}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.target.value > 0) setCustomMinutes(e.target.value);
                    }}
                    id="custom-timer-input"
                  />
                  <button
                    className="timer-control-btn"
                    onClick={() => {
                      const val = document.getElementById('custom-timer-input').value;
                      if (val > 0) setCustomMinutes(val);
                    }}
                  >
                    ▶ Start
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="detail-content">
        <div className="detail-grid">
          <div className="detail-section ingredients-section">
            <h2>🧾 Ingredients</h2>
            {(() => {
              const isGrouped = Array.isArray(recipe.ingredients) && recipe.ingredients.length > 0 && typeof recipe.ingredients[0] === 'object';
              if (isGrouped) {
                return recipe.ingredients.map((group, gi) => (
                  <div key={gi} className="ingredient-group">
                    {group.group && <h4 className="ingredient-group-title">{group.group}</h4>}
                    <ul className="ingredients-list">
                      {group.items.map((item, i) => (
                        <li key={i} className="ingredient-item">
                          <span className="ingredient-check">○</span>
                          {scaleItem(item)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ));
              }
              return (
                <ul className="ingredients-list">
                  {recipe.ingredients?.map((ingredient, i) => (
                    <li key={i} className="ingredient-item">
                      <span className="ingredient-check">○</span>
                      {scaleItem(ingredient)}
                    </li>
                  ))}
                </ul>
              );
            })()}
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
            <p className="nutrition-subtitle">
              Per serving {recipe.nutrition.servingSize && `(≈${recipe.nutrition.servingSize})`}
            </p>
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
