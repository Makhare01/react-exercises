import { useState } from "react";
import "./example-3.css";
import { ShoppingCart } from "./shopping-cart";
import { ShoppingList } from "./shopping-list";

export const Example3 = () => {
  const [products] = useState([
    { id: 1, name: "Apple", price: 1.5 },
    { id: 2, name: "Banana", price: 0.75 },
    { id: 3, name: "Orange", price: 2.0 },
    { id: 4, name: "Milk", price: 3.5 },
    { id: 5, name: "Bread", price: 2.25 },
  ]);

  const [cartItems, setCartItems] = useState([]);

  // Add item to cart
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Update item quantity
  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Remove item from cart
  const handleRemoveItem = (itemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };

  return (
    <div className="shopping-container">
      <h1 className="shopping-title">Shopping Cart Example</h1>
      <p className="shopping-description">
        This example demonstrates props lifting where the parent component
        manages the cart state and shares it with child components through
        props.
      </p>

      <div className="shopping-layout">
        <ShoppingList products={products} onAddToCart={handleAddToCart} />
        <ShoppingCart
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </div>
    </div>
  );
};
