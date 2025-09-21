// src/pages/CartPage.jsx
import { Link } from "react-router-dom";
import { X, Truck, Lock } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cartItems, loading, updateQuantity, removeFromCart, updateSize, updateColor } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity,
    0
  );

  if (loading) {
    return <div className="text-center mt-20">Loading...</div>;
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold">Your Cart is Empty</h2>
        <Link to="/womens" className="text-blue-600 underline mt-4 block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">Your Cart</h1>
      <Link to="/womens" className="text-blue-600 underline mb-6 block">
        ← Continue Shopping
      </Link>

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-6 items-center gap-4 border-b py-4"
        >
          {/* Image */}
          <img
            src={item.main_image_url || "/images/placeholder.png"}
            alt={item.product_name}
            className="w-20 h-20 object-cover"
          />

          {/* Product Info */}
          <div className="col-span-2">
            <h2 className="font-bold">{item.product_name}</h2>
            <p className="text-sm">{item.sub_name}</p>
            <p className="mt-2">₹{item.price}</p>
          </div>

          {/* Size */}
<select
  value={item.size?.id || ""}
  onChange={(e) => {
    const newSizeId = parseInt(e.target.value);
    const newSize = item.available_sizes.find((s) => s.id === newSizeId);
    updateSize(item.id, newSize); // we will create this function
  }}
  className="border p-2 rounded"
>
  {item.available_sizes.map((s) => (
    <option key={s.id} value={s.id}>
      {s.value}
    </option>
  ))}
</select>

          {/* Quantity */}
          <div className="flex items-center border px-2 rounded w-fit">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="px-2"
            >
              -
            </button>
            <span className="px-3">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="px-2"
            >
              +
            </button>
          </div>

          {/* Remove */}
          <button
            onClick={() => removeFromCart(item.id)}
            className="p-2 bg-gray-200 rounded-full hover:bg-red-500 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>
      ))}

      {/* Summary */}
      <div className="mt-6 border-t pt-6">
        <h2 className="text-xl font-bold">Summary</h2>
        <p className="mt-2">Total: ₹{total.toFixed(2)}</p>
        <p>Delivery: Free</p>

        <Link to="/about" className="flex items-center mt-4 text-blue-600">
          <Truck className="mr-2" size={18} /> Delivery & Return Information
        </Link>

        <Link
          to="/checkout"
          className="flex items-center justify-center gap-2 mt-6 bg-black text-white py-3 rounded"
        >
          <Lock size={18} /> Checkout Securely
        </Link>
      </div>
    </div>
  );
}
