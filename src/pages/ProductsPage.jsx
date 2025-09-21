// src/pages/ProductsPage.jsx
import React, { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";
import "./Products.css";

export default function ProductsPage({ category }) {
  const [products, setProducts] = useState([]);
  const [sortOpen, setSortOpen] = useState(false);
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    fetchProducts();
  }, [category]);

  async function fetchProducts() {
    try {
      const res = await api.get(`products/?category=${category}`);
      setProducts(res.data);
    } catch (err) {
      console.error("Products fetch error", err);
    }
  }

  function onAddedToCart() {
    // Optionally refresh cart count via CartContext
    // e.g., call context.refresh()
  }

  return (
    <div className="products-page">
      <div className="products-topbar">
        <div className="filters">Filters ➜</div>
        <div className="sort-wrapper">
          <button className="sort-btn" onClick={() => setSortOpen(!sortOpen)}>Sort by</button>
          {sortOpen && (
            <div className="sort-dropdown">
              <div onClick={() => { setSort("featured"); setSortOpen(false); }}>Featured</div>
              <div onClick={() => { setSort("new"); setSortOpen(false); }}>New arrivals</div>
              <div onClick={() => { setSort("price_asc"); setSortOpen(false); }}>Price: Low to high</div>
              <div onClick={() => { setSort("price_desc"); setSortOpen(false); }}>Price: High to low</div>
              <div onClick={() => { setSort("rating"); setSortOpen(false); }}>Overall Rating</div>
            </div>
          )}
        </div>
      </div>

      <div className="products-grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onAdded={onAddedToCart} />
        ))}
      </div>
    </div>
  );
}
