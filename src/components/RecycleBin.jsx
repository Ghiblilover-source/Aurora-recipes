function RecycleBin({ bin, onRestore, onPermanentDelete, onEmptyBin }) {
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (bin.length === 0) {
    return (
      <div className="bin-page">
        <div className="favorites-empty">
          <span className="empty-icon">🗑️</span>
          <h2>Bin is empty</h2>
          <p>Deleted recipes will appear here so you can restore them.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bin-page">
      <div className="bin-header">
        <h2>🗑️ Recycle Bin</h2>
        <button className="empty-bin-btn" onClick={onEmptyBin}>
          Empty Bin
        </button>
      </div>
      <p className="bin-hint">Deleted recipes are kept here. Restore them to get them back in My Recipes.</p>
      <div className="bin-list">
        {bin.map((recipe) => (
          <div key={recipe.id} className="bin-item">
            <div
              className="bin-item-icon"
              style={{ background: `linear-gradient(135deg, ${recipe.color || '#FF6B6B'}, ${recipe.color || '#FF6B6B'}88)` }}
            >
              <span>{recipe.image_emoji}</span>
            </div>
            <div className="bin-item-info">
              <h3>{recipe.title}</h3>
              <p>{recipe.cuisine} &middot; {recipe.category}</p>
              <span className="bin-item-date">Deleted {formatDate(recipe.deletedAt)}</span>
            </div>
            <div className="bin-item-actions">
              <button className="restore-btn" onClick={() => onRestore(recipe.id)} title="Restore recipe">
                ♻️ Restore
              </button>
              <button className="perm-delete-btn" onClick={() => onPermanentDelete(recipe.id)} title="Delete permanently">
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecycleBin;
