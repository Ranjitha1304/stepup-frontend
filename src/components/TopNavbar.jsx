// src/components/TopNavbar.jsx
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import classNames from "classnames";

export default function TopNavbar({ auth, setAuth }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { count, clearCart } = useCart();
  const location = useLocation();

  function handleSearchSubmit(e) {
    e.preventDefault();
    const q = search.trim().toLowerCase();
    if (q.includes("women")) return navigate("/women");
    if (q.includes("men")) return navigate("/men");
    if (q.includes("kid")) return navigate("/kids");
    navigate("/");
  }

  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    clearCart(); // ✅ clear cart immediately
    setAuth(false);
    navigate("/login");
  }

  const navItems = [
    { name: "Home", to: "/" },
    { name: "About Us", to: "/about" },
    { name: "Contact Us", to: "/contact" },
    auth ? { name: "Logout", to: "#", onClick: handleLogout } : { name: "Login", to: "/login" },
    { name: "Cart", to: "/cart" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-800" style={{ background: "#2F4F4F" }}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.jpg" alt="logo" className="w-15 h-a rounded-full object-cover" />
          </Link>
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center gap-2">
            <div className="relative">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search here"
                className="search-input w-96 bg-white pl-12 pr-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button type="submit" className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600">
                <i className="bx bx-search text-black"></i>
              </button>
            </div>
          </form>
        </div>

        {/* Desktop nav items */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) =>
            item.name === "Logout" ? (
              <button key={item.name} onClick={item.onClick} className="text-md text-white hover:text-paleRed">
                {item.name}
              </button>
            ) : (
              <Link
                key={item.name}
                to={item.to}
                className={classNames("text-md text-white hover:text-paleRed", {
                  "nav-active": location.pathname === item.to,
                })}
              >
                <div className="flex items-center">
                  {item.name === "Cart" && (
                    <div className="relative flex items-center">
                      <span className="mr-1">Cart</span>
                      <i className="bx bx-cart text-xl"></i>
                      {count > 0 && <span className="cart-badge absolute -top-2 -right-2">{count}</span>}
                    </div>
                  )}
                  {item.name !== "Cart" && item.name}
                </div>
              </Link>
            )
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center gap-3">
          <form onSubmit={handleSearchSubmit} className="flex items-center">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search here"
              className="search-input w-40 bg-white/90"
            />
          </form>
          <button aria-label="toggle" onClick={() => setOpen((v) => !v)} className="p-2">
            <i className={open ? "bx bx-x text-white text-2xl" : "bx bx-menu text-white text-2xl"}></i>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white/95 px-4 py-3 shadow">
          <div className="flex flex-col gap-2">
            {navItems.map((item) =>
              item.name === "Logout" ? (
                <button
                  key={item.name}
                  onClick={() => {
                    item.onClick();
                    setOpen(false);
                  }}
                  className="py-2 px-3 text-left rounded text-slate-800"
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={item.name}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={classNames("py-2 px-3 rounded", {
                    "bg-paleRed/30": location.pathname === item.to,
                  })}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-slate-800">{item.name}</span>
                    {item.name === "Cart" && count > 0 && <span className="cart-badge">{count}</span>}
                  </div>
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
