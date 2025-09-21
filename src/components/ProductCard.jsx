// src/components/ProductCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleBuy = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = () => {
    const firstSizeId = product.sizes?.[0]?.id;
    const firstColorId = product.colors?.[0]?.id;

    if (!firstSizeId || !firstColorId) {
      console.error("Cannot add to cart: missing size or color");
      return;
    }

    addToCart(product, firstSizeId, firstColorId, 1);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.thumbnail || product.main_image_url || "/images/placeholder.png"}
          alt={product.name}
        />
      </div>

      <div className="product-body">
        <h4 className="product-name">{product.name}</h4>
        <div className="product-sub">{product.sub_name}</div>

        {/* Rating stars */}
        <div className="rating">
          {Array.from({ length: 5 }).map((_, idx) => (
            <span
              key={idx}
              className={idx < Math.round(product.rating) ? "star filled" : "star"}
            >
              ★
            </span>
          ))}
        </div>

        <div className="price">MRP ₹ {product.price}</div>

        {/* Colors */}
        {Array.isArray(product.colors) && product.colors.length > 0 && (
          <div className="color-row">
            <div className="color-label">Color</div>
            <div className="swatches">
              {product.colors.slice(0, 3).map((c, idx) => (
                <button
                  key={idx}
                  className="swatch"
                  style={{ backgroundColor: c.hex }}
                  aria-label={c.name || `color-${idx}`}
                  disabled
                />
              ))}
            </div>
          </div>
        )}

        <div className="card-actions">
          <button className="btn-outline" onClick={handleBuy}>
            Buy
          </button>
          <button className="btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
