export default function ProductCard({ product, addToCart, removeFromCart, decreaseQuantity, inCart }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col hover:bg-gray-50 transition">
      <img src={product.image} alt={product.name} className="h-48 w-full object-cover rounded mb-2" />
      <h2 className="font-semibold text-lg text-gray-800">{product.name}</h2>
      <p className="text-pink-600 font-bold">${product.price}</p>

      {inCart ? (
        <div className="mt-auto flex items-center gap-2">
          <button onClick={() => decreaseQuantity(product.id)} className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-md transition">-</button>
          <span>{inCart.quantity}</span>
          <button onClick={() => addToCart(product)} className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-md transition">+</button>
          <button onClick={() => removeFromCart(product.id)} className="ml-auto bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition">Remove</button>
        </div>
      ) : (
        <button onClick={() => addToCart(product)} className="mt-auto bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-md transition">Add to Cart</button>
      )}
    </div>
  );
}