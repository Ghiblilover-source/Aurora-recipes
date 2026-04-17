function ShoppingCart({ items, onToggleCheck, onRemoveItem, onClearCart, aiAvailable, onEstimatePrices, estimating }) {
  const uncheckedItems = items.filter((i) => !i.checked);
  const checkedItems = items.filter((i) => i.checked);

  // Sum prices (strip non-digits, try to parse)
  const parsePrice = (p) => {
    if (!p) return 0;
    const match = String(p).match(/[\d.,]+/);
    if (!match) return 0;
    return parseFloat(match[0].replace(',', '.')) || 0;
  };

  const totalCost = uncheckedItems.reduce((sum, item) => sum + parsePrice(item.price), 0);
  const hasAnyPrices = items.some((i) => i.price);

  if (items.length === 0) {
    return (
      <div className="shopping-cart-page">
        <div className="favorites-empty">
          <span className="empty-icon">🛒</span>
          <h2>Your cart is empty</h2>
          <p>Add a recipe's ingredients to your shopping cart from any recipe page!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="shopping-cart-page">
      <div className="shopping-cart-header">
        <h2>🛒 Shopping Cart</h2>
        <div className="shopping-cart-actions">
          {aiAvailable && !hasAnyPrices && (
            <button
              className="estimate-prices-btn"
              onClick={onEstimatePrices}
              disabled={estimating}
            >
              {estimating ? 'Estimating...' : '💰 Estimate Prices'}
            </button>
          )}
          <button className="empty-bin-btn" onClick={onClearCart}>Clear Cart</button>
        </div>
      </div>

      <p className="cart-hint">Tick items you already have. Unchecked items count toward your total.</p>

      {uncheckedItems.length > 0 && (
        <div className="cart-section">
          <h3 className="cart-section-title">To buy ({uncheckedItems.length})</h3>
          <div className="cart-list">
            {uncheckedItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onToggleCheck={onToggleCheck}
                onRemoveItem={onRemoveItem}
              />
            ))}
          </div>
        </div>
      )}

      {checkedItems.length > 0 && (
        <div className="cart-section checked-section">
          <h3 className="cart-section-title">Already have ({checkedItems.length})</h3>
          <div className="cart-list">
            {checkedItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onToggleCheck={onToggleCheck}
                onRemoveItem={onRemoveItem}
              />
            ))}
          </div>
        </div>
      )}

      {hasAnyPrices && uncheckedItems.length > 0 && (
        <div className="cart-total">
          <span>Estimated total:</span>
          <span className="cart-total-amount">€{totalCost.toFixed(2)}</span>
        </div>
      )}
    </div>
  );
}

function CartItem({ item, onToggleCheck, onRemoveItem }) {
  return (
    <div className={`cart-item ${item.checked ? 'checked' : ''}`}>
      <label className="cart-checkbox-label">
        <input
          type="checkbox"
          checked={item.checked}
          onChange={() => onToggleCheck(item.id)}
        />
        <span className="cart-checkbox-custom"></span>
      </label>
      <div className="cart-item-info">
        <span className="cart-item-name">{item.name}</span>
        {item.fromRecipes && item.fromRecipes.length > 0 && (
          <span className="cart-item-source">From: {item.fromRecipes.join(', ')}</span>
        )}
      </div>
      {item.price && (
        <span className="cart-item-price">{item.price}</span>
      )}
      <button className="cart-item-remove" onClick={() => onRemoveItem(item.id)} title="Remove">✕</button>
    </div>
  );
}

export default ShoppingCart;
