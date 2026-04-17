import { useState, useRef } from 'react';

function FridgeScan({ onRecipesGenerated, onClose }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ingredients, setIngredients] = useState(null);
  const [error, setError] = useState(null);
  const fileRef = useRef(null);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;

    setPreview(URL.createObjectURL(file));
    setIngredients(null);
    setError(null);

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      setImage({ data: base64, mediaType: file.type });
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleScan = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/fridge-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: image.data, mediaType: image.mediaType }),
      });
      if (!res.ok) throw new Error('Scan failed');
      const data = await res.json();
      setIngredients(data.ingredients);
      onRecipesGenerated(data.recipes);
    } catch (err) {
      setError('Could not scan the image. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fridge-scan-overlay" onClick={onClose}>
      <div className="fridge-scan-modal" onClick={(e) => e.stopPropagation()}>
        <button className="fridge-scan-close" onClick={onClose}>✕</button>
        <h2>📸 Scan Your Fridge</h2>
        <p className="fridge-scan-hint">Upload a photo of your fridge, pantry or ingredients and AI will suggest recipes</p>

        <div
          className={`fridge-scan-dropzone ${preview ? 'has-image' : ''}`}
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          {preview ? (
            <img src={preview} alt="Your ingredients" className="fridge-scan-preview" />
          ) : (
            <div className="fridge-scan-placeholder">
              <span>📷</span>
              <p>Click to upload or drag & drop</p>
              <p className="fridge-scan-formats">JPG, PNG, WEBP</p>
            </div>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            hidden
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>

        {preview && !loading && !ingredients && (
          <button className="fridge-scan-btn" onClick={handleScan}>
            🔍 Scan Ingredients & Get Recipes
          </button>
        )}

        {preview && !ingredients && !loading && (
          <button className="fridge-scan-change" onClick={() => { setPreview(null); setImage(null); }}>
            Change photo
          </button>
        )}

        {loading && (
          <div className="fridge-scan-loading">
            <div className="loader" />
            <p>AI is scanning your ingredients...</p>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        {ingredients && (
          <div className="fridge-scan-results">
            <h3>🧾 Found Ingredients</h3>
            <div className="fridge-scan-ingredients">
              {ingredients.map((item, i) => (
                <span key={i} className="ingredient-tag">{item}</span>
              ))}
            </div>
            <p className="fridge-scan-done">Recipes generated below — close this to see them!</p>
            <button className="fridge-scan-btn" onClick={onClose}>
              ✨ View Recipes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FridgeScan;
