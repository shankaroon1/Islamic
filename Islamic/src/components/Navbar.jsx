export default function Navbar({ cartCount, total }) {
  return (
    <nav className="bg-green-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">MyStore</h1>
      <div className="flex items-center gap-4">
        <div className="relative">
          <span className="material-icons">shopping_cart</span>
          {cartCount>0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-xs w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>
          )}
        </div>
        <span>Total: ${total}</span>
      </div>
    </nav>
  );
}