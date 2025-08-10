export const ShoppingCart = ({ cartItems, onUpdateQuantity, onRemoveItem }) => {
  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  return (
    <div className="shopping-section">
      <h2 className="section-title">Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center", color: "#666" }}>Your cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-info">
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-price">${item.price} each</p>
              </div>
              <div className="quantity-controls">
                <button
                  className="quantity-button"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span className="quantity-display">{item.quantity}</span>
                <button
                  className="quantity-button"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
                <button
                  className="quantity-button remove"
                  onClick={() => onRemoveItem(item.id)}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
          <div className="cart-total">
            <p className="total-text">Total: ${calculateTotal().toFixed(2)}</p>
          </div>
        </>
      )}
    </div>
  );
};
