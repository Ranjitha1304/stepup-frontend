// src/pages/CheckoutPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../api";
import "./Checkout.css";

export default function CheckoutPage() {
  const { cartItems, count, fetchCart, clearCart } = useCart();
  const navigate = useNavigate();

  // form state
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address_line1: "",
    city: "",
    state: "",
    landmark: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cartItems.reduce(
    (sum, it) => sum + parseFloat(it.price || it.unit_price || 0) * it.quantity,
    0
  );

  // helper validators
  const isLetters = (v) => /^[A-Za-z\s]+$/.test(v);
  const isEmail = (v) => /\S+@\S+\.\S+/.test(v);
  const isDigits = (v) => /^\d+$/.test(v);

  const validate = () => {
    const e = {};
    if (!form.first_name || form.first_name.trim().length < 3 || form.first_name.trim().length > 15 || !isLetters(form.first_name.trim()))
      e.first_name = "First name required (3-15 letters only)";
    if (form.last_name) {
      if (form.last_name.trim().length < 3 || form.last_name.trim().length > 15 || !isLetters(form.last_name.trim()))
        e.last_name = "Last name must be 3-15 letters";
    }
    if (!form.email || !isEmail(form.email)) e.email = "Valid email required";
    if (!form.phone || !isDigits(form.phone) || form.phone.trim().length !== 10) e.phone = "Phone must be 10 digits";
    if (!form.address_line1 || form.address_line1.trim().length < 10) e.address_line1 = "Address must be at least 10 characters";
    if (!form.city || !isLetters(form.city) || form.city.trim().length < 3) e.city = "City must be letters, min 3";
    if (!form.state || !isLetters(form.state) || form.state.trim().length < 3) e.state = "State must be letters, min 3";
    if (!form.pincode || !isDigits(form.pincode) || form.pincode.trim().length !== 6) e.pincode = "Pincode must be 6 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleCancel = (e) => {
    e.preventDefault();
    navigate("/cart");
  };

  const handleOrderNow = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    setSubmitting(true);
    const payload = {
  total_price: Number(subtotal.toFixed(2)),   // ensure number, not string
  shipping_address: {
    first_name: form.first_name.trim(),
    last_name: form.last_name.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    address_line1: form.address_line1.trim(),
    city: form.city.trim(),
    state: form.state.trim(),
    pincode: form.pincode.trim(),
    landmark: form.landmark.trim(),
  },
  items: cartItems.map((it) => ({
    product_id: it.product?.id || it.product || it.id,   // ensure integer id
    product_name: it.product_name || it.name,
    sub_name: it.sub_name || "",
    main_image_url: it.main_image_url || it.image || "",
    unit_price: Number(it.price || it.unit_price || 0),
    quantity: it.quantity,
    size: typeof it.size === "object" ? it.size.value : it.size || "",
    color: typeof it.color === "object" ? it.color.name : it.color || "",
  })),
};

    try {
      const res = await api.post("checkout/", payload);
      const orderNumber = res.data.order_number || res.data.order_number;
      // clear frontend cart
      clearCart();
      // optional: fetchCart() to refresh
      // navigate to thank you with order number
      navigate("/thankyou", { state: { orderNumber: res.data.order_number, orderId: res.data.id  } });
    } catch (err) {
      console.error("Checkout failed", err.response?.data || err.message);
      alert("Checkout failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-left-col">
        <div className="checkout-summary">
          <h3 className="checkout-summary-heading">Order Summary</h3>

          {cartItems.map((item, idx) => (
            <div key={idx} className="summary-product-row">
              <div className="summary-product-left">
                <img src={item.main_image_url || item.image || "/images/placeholder.png"} alt={item.product_name || item.name} />
              </div>
              <div className="summary-product-right">
                <div className="summary-product-name">{item.product_name || item.name}</div>
                <div className="summary-product-sub">{item.sub_name || item.sub_name || ""}</div>

                <div className="summary-meta">
                  <div className="meta-label">Size</div>
                  <div className="meta-value">{item.size?.value || item.size || "-"}</div>
                </div>

                <div className="summary-meta">
                  <div className="meta-label">Quantity</div>
                  <div className="meta-value">{item.quantity}</div>
                </div>

                <div className="summary-meta">
                  <div className="meta-label">MRP</div>
                  <div className="meta-value">₹ {parseFloat(item.price || item.unit_price || 0).toLocaleString()}</div>
                </div>
              </div>
            </div>
          ))}

          <hr className="summary-divider" />

          <div className="summary-totals">
            <div className="tot-row">
              <div>Amount</div>
              <div>₹ {subtotal.toFixed(2)}</div>
            </div>
            <div className="tot-row">
              <div>Delivery fees</div>
              <div>Free</div>
            </div>

            <hr className="summary-divider" />

            <div className="tot-row total">
              <div>Total</div>
              <div>₹ {subtotal.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="checkout-right-col">
        <h1 className="checkout-title">Complete Your Order</h1>

        <form className="checkout-form" onSubmit={handleOrderNow} noValidate>
          <h3>Personal Details</h3>
          <div className="two-cols">
            <div className="form-group">
              <label>First Name</label>
              <input name="first_name" value={form.first_name} onChange={handleChange} placeholder="Enter your first name" />
              {errors.first_name && <div className="error">{errors.first_name}</div>}
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input name="last_name" value={form.last_name} onChange={handleChange} placeholder="Enter your last name" />
              {errors.last_name && <div className="error">{errors.last_name}</div>}
            </div>
          </div>

          <div className="two-cols">
            <div className="form-group">
              <label>Email id</label>
              <input name="email" value={form.email} onChange={handleChange} placeholder="Enter your email" />
              {errors.email && <div className="error">{errors.email}</div>}
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="Enter your phone no" />
              {errors.phone && <div className="error">{errors.phone}</div>}
            </div>
          </div>

          <h3>Shipping Address</h3>
          <div className="form-group full">
            <label>Address Line 1</label>
            <input name="address_line1" value={form.address_line1} onChange={handleChange} placeholder="Enter your address" />
            {errors.address_line1 && <div className="error">{errors.address_line1}</div>}
          </div>

          <div className="two-cols">
            <div className="form-group">
              <label>City</label>
              <input name="city" value={form.city} onChange={handleChange} placeholder="Your city" />
              {errors.city && <div className="error">{errors.city}</div>}
            </div>
            <div className="form-group">
              <label>State</label>
              <input name="state" value={form.state} onChange={handleChange} placeholder="Your state" />
              {errors.state && <div className="error">{errors.state}</div>}
            </div>
          </div>

          <div className="two-cols">
            <div className="form-group">
              <label>Landmark</label>
              <input name="landmark" value={form.landmark} onChange={handleChange} placeholder="Any landmark(famous place/mall)" />
            </div>
            <div className="form-group">
              <label>Pincode</label>
              <input name="pincode" value={form.pincode} onChange={handleChange} placeholder="Code" />
              {errors.pincode && <div className="error">{errors.pincode}</div>}
            </div>
          </div>

          <div className="form-actions">
            <button className="checkout-cancel-btn" onClick={handleCancel} type="button">Cancel</button>
            <button className="checkout-order-btn" type="submit" disabled={submitting}>
              {submitting ? "Placing..." : "Order Now"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
