import React, { useState } from "react";
import productsData from "../data/products.js";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";

function Home() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? productsData
      : productsData.filter((p) => p.category === category);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (product) => {
    setCart(cart.filter((item) => item.id !== product.id));
  };

  const categories = ["All", "Clothes", "Islamic", "Electronics", "Accessories"];

  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh" }}>
      <Navbar cart={cart} />

      {/* Hero Banner */}
      <div
        style={{
          backgroundColor: "darkgreen",
          color: "white",
          textAlign: "center",
          padding: "60px 20px",
          fontSize: "24px",
        }}
      >
        Ramadan Collection – Islamic Fashion & Electronics
      </div>

      {/* Category Filter */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          padding: "15px",
          overflowX: "auto",
          background: "white",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              background: category === cat ? "darkgreen" : "#eee",
              color: category === cat ? "white" : "black",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>

      {/* Cart Section */}
      <div style={{ padding: "20px" }}>
        <h2>🛒 Your Cart</h2>
        {cart.length === 0 && <p>Cart is empty</p>}
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 0",
              borderBottom: "1px solid #ddd",
            }}
          >
            <span>{item.name} (x{item.quantity})</span>
            <button
              onClick={() => removeFromCart(item)}
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "5px",
                padding: "4px 8px",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;