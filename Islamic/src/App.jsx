import { useState } from "react";
import products from "./data/products";
import ProductCard from "./components/ProductCard";
import Navbar from "./components/Navbar";

export default function App() {
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]);

  const filteredProducts =
    category === "all" ? products : products.filter(p => p.category === category);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(p => p.id !== id));
  const decreaseQuantity = (id) => setCart(prev =>
    prev.map(p => p.id === id ? { ...p, quantity: p.quantity - 1 } : p).filter(p => p.quantity > 0)
  );

  const totalPrice = cart.reduce((sum, p) => sum + p.price * p.quantity, 0).toFixed(2);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar cartCount={cart.reduce((sum, p) => sum + p.quantity, 0)} total={totalPrice} />

      <div className="p-4">
        <div className="flex gap-2 mb-4 flex-wrap">
          {["all","Clothes","Islamic","Electronics","Accessories"].map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded ${category===cat?"bg-green-600 text-white":"bg-white border"}`}
            >
              {cat.charAt(0).toUpperCase()+cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              decreaseQuantity={decreaseQuantity}
              inCart={cart.find(item => item.id === p.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}