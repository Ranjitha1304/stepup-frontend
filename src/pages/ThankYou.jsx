// src/pages/ThankYou.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Checkout.css"; // reuse styles for color variables

export default function ThankYou() {
  const loc = useLocation();
  const navigate = useNavigate();
  const orderNumber = loc.state?.orderNumber || "ORD-XXXXXX";

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', padding: 24
    }}>
      <div style={{
        border: '1px solid #ddd', padding: 28, borderRadius: 8, width: 720, textAlign: 'center', background: '#fff'
      }}>
        <img src="/logo.jpg" alt="logo" style={{ width: 84, height: 84, objectFit: 'cover', marginBottom: 16, borderRadius: 8 }} />
        <h2 style={{ fontSize: 24, fontWeight: 800 }}>Thank you for ordering</h2>
        <p style={{ marginTop: 8, color: '#444' }}>
          We've received your order and will ship within 5-7 business days.
        </p>
        <p style={{ marginTop: 10, fontWeight: 600 }}>
          Your order number is <span style={{ color: '#274e4b' }}>#{orderNumber}</span>
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 18 }}>
          <button
            onClick={() => navigate("/orders")}
            style={{
              background: '#fff',
              color: '#000',
              border: '1px solid #ccc',
              padding: '10px 28px',
              borderRadius: 6,
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            View Order
          </button>
          <button
            onClick={() => navigate(`/track-orders/${loc.state?.orderId}`)}
            style={{
              background: '#274e4b',
              color: '#fff',
              border: 'none',
              padding: '10px 28px',
              borderRadius: 6,
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Track Order
          </button>
        </div>
      </div>
    </div>
  );
}
