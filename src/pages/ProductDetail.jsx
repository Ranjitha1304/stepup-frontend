// src/pages/ProductDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);

  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  async function fetchProduct() {
    try {
      const res = await api.get(`products/${id}/`);
      setProduct(res.data);

      // Default selection
      if (res.data.colors?.length) setSelectedColor(res.data.colors[0]);
      if (res.data.sizes?.length) setSelectedSize(res.data.sizes[0]);
    } catch (err) {
      console.error("Product detail error", err);
    }
  }

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      alert("Please select a size");
      return;
    }
    if (product.colors?.length && !selectedColor) {
      alert("Please select a color");
      return;
    }

    addToCart(product, selectedSize?.id, selectedColor?.id, qty);
    alert("Added to cart");
  };

  const handleBuyNow = () => {
    if (product.sizes?.length && !selectedSize) {
      alert("Please select a size");
      return;
    }
    if (product.colors?.length && !selectedColor) {
      alert("Please select a color");
      return;
    }

    addToCart(product, selectedSize?.id, selectedColor?.id, qty);
    navigate("/Checkout");
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="product-detail">
      <div className="detail-grid">
        {/* Images Grid */}
        <div className="images-grid">
          {product.images?.slice(0, 6).map((img) => (
            <div key={img.id} className="image-cell">
              <img src={img.image} alt={product.name} />
            </div>
          ))}
        </div>

        {/* Right Side */}
        <div className="detail-right">
          <h2 className="pd-name">{product.name}</h2>
          <div className="pd-sub">{product.sub_name}</div>
          <div className="pd-price">MRP ₹ {product.price}</div>

          {/* Rating */}
          <div className="rating">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={i < Math.round(product.rating) ? "star filled" : "star"}
              >
                ★
              </span>
            ))}
          </div>

          {/* Colors */}
          {product.colors?.length > 0 && (
            <div className="pd-color">
              <div className="color-label">Color: {selectedColor?.name}</div>
              <div className="color-circles">
                {product.colors.map((c) => (
                  <button
                    key={c.id}
                    className={`color-circle ${
                      selectedColor?.id === c.id ? "selected" : ""
                    }`}
                    style={{ backgroundColor: c.hex }}
                    onClick={() => setSelectedColor(c)}
                  />
                ))}
              </div>
            </div>
          )}

          <hr />

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div className="pd-sizes">
              <div className="sizes-label">Shoe Size</div>
              <div className="sizes-list">
                {product.sizes.map((s) => (
                  <button
                    key={s.id}
                    className={`size-box ${
                      selectedSize?.id === s.id ? "selected" : ""
                    }`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s.value}
                  </button>
                ))}
              </div>
            </div>
          )}

          <hr />

          {/* Quantity */}
          <div className="pd-qty">
            <div>Quantity</div>
            <div className="qty-controls">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
          </div>
<hr />
          {/* Actions */}
          <div className="pd-actions">
            <button className="btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="btn-outline" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>

          {/* Optional Images */}
          {product.secure_checkout_image && (
            <div className="secure-image">
              <img src={product.secure_checkout_image} alt="secure checkout" />
            </div>
          )}
          {product.size_help_image && (
            <div className="size-help">
              <img src={product.size_help_image} alt="size help" />
            </div>
          )}

          {/* Features */}
          <div className="features-chip">
            <div>COD Available</div>
            
            <div>24 Hour Dispatch</div>
            <div>7 Days easy return & exchange</div>
          </div>
                {/* Description */}
      <section className="product-details-text">
        <h3>Product Details</h3>
        <p>
          {product.description ||
            "The shoes from comfy steps are perfect for your casual summer outings. Featuring a tan upper with navy blue accents and intricate white stitching, these shoes offer a trendy look. The twin elasticated gussets and lace up fastening ensures a quick and secure fit, while the gripped outsole provides stanility and security."}
        </p>
      </section>

        </div>
      </div>

    </div>
  );
}
