// src/pages/TrackOrderPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import "./TrackOrder.css";

import cartIcon from "../assets/cart.png";
import homeIcon from "../assets/home.png";
import truckIcon from "../assets/truck.png";
import thumbsIcon from "../assets/thumbsup.png";

export default function TrackOrderPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(`/track-orders/?order_id=${orderId}`, {
          headers: { Authorization: token ? `Bearer ${token}` : "" },
        });
        console.log("Fetched order:", res.data); // 👀 debug backend response
        setOrder(res.data);
      } catch (err) {
        console.error("Failed to fetch order", err);
      }
    }
    fetchOrder();
  }, [orderId]);

  if (!order) return <div>Loading...</div>;

  // Debug
  console.log("Order status:", order.status);
  console.log("Order number:", order.order_number);

  const steps = [
    { key: "Pending", label: "Order Placed", icon: cartIcon, date: order.created_at },
    { key: "Processing", label: "Order Dispatched", icon: homeIcon },
    { key: "Shipped", label: "Order in Transit", icon: truckIcon },
    { key: "Delivered", label: "Delivered Successfully", icon: thumbsIcon },
  ];

  // Handle lowercase or mismatched keys
  const currentStepIndex = steps.findIndex(
    (s) => s.key.toLowerCase() === order.status?.toLowerCase()
  );

  const firstItem = order.items && order.items.length > 0 ? order.items[0] : null;

  return (
    <div className="trackorder-container">
      {/* Header section */}
      <div className="order-header">
        {firstItem && (
          <>
            <img
              src={firstItem.main_image_url || "/images/placeholder.png"}
              alt={firstItem.product_name}
              className="order-image"
            />
            <div className="order-info">
              <div className="order-title">{firstItem.product_name}</div>
              <div className="order-sub">{firstItem.sub_name}</div>
            </div>
          </>
        )}
        <div className="order-number">
          Order No: {order.order_number || order.id || order.orderId}
        </div>
      </div>

      {/* Timeline */}
      <div className="timeline-box">
        {steps.map((step, idx) => {
          const isCompleted = idx <= currentStepIndex;
          const isLast = idx === steps.length - 1;

          return (
            <div className="timeline-step" key={step.key}>
              <div className="timeline-left">
                <img
                  src={step.icon}
                  alt={step.label}
                  className={`timeline-icon ${isCompleted ? "active" : "inactive"}`}
                />
                {!isLast && (
                  <div
                    className={`timeline-line ${idx < currentStepIndex ? "solid" : "dotted"}`}
                  />
                )}
              </div>

              <div className={`timeline-content ${isCompleted ? "active" : "inactive"}`}>
                <div className="timeline-label">{step.label}</div>
                {step.key === "Pending" && step.date && (
                  <div className="timeline-date">
                    {new Date(step.date).toLocaleString()}
                  </div>
                )}
                {step.key === "Delivered" && !isCompleted && (
                  <div className="timeline-note">Not delivered yet</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
