// src/App.jsx
import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import TopNavbar from './components/TopNavbar'
import SubNavbar from './components/SubNavbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Cart from './pages/Cart'
import ProductsPage from './pages/ProductsPage'
import ProductDetail from "./pages/ProductDetail";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import CheckoutPage from './pages/CheckoutPage';
import ThankYou from './pages/ThankYou';
import OrderView from './pages/OrderView';

import TrackOrderPage from './pages/TrackOrderPage';

export default function App() {
  const [auth, setAuth] = useState(false);

  useEffect(() => {
    const access = localStorage.getItem("access"); // ✅ use actual access token
    setAuth(!!access);
  }, []);

  return (
    <>
      <TopNavbar auth={auth} setAuth={setAuth} />
      <SubNavbar />
      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/login" element={<Login setAuth={setAuth} />} />
          {/* <Route path="/Checkout" element={<CheckoutPage/>} /> */}
          <Route path="/cart" element={<Cart/>} />
          <Route path="*" element={<Home/>} />
          <Route path="/men" element={<ProductsPage category="men" />} />
          <Route path="/women" element={<ProductsPage category="women" />} />
          <Route path="/kids" element={<ProductsPage category="kids" />} />
          <Route path="/product/:id" element={<ProductDetail />} />

          <Route path="/checkout" element={<CheckoutPage/>} />
          <Route path="/thankyou" element={<ThankYou/>} />
          <Route path="/orders" element={<OrderView/>} />

          <Route path="/track-orders/:orderId" element={<TrackOrderPage />} />

        </Routes>
        <Footer />
      </div>
    </>
  )
}
