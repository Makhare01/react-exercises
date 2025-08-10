export const ShoppingList = ({ products, onAddToCart }) => {
  return (
    <div className="shopping-section">
      <h2 className="section-title">Shopping List</h2>
      {products.map((product) => (
        <div key={product.id} className="product-item">
          <div className="product-info">
            <p className="product-name">{product.name}</p>
            <p className="product-price">${product.price}</p>
          </div>
          <button className="add-button" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};
