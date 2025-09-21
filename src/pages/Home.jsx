import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api"; 
import "./Home.css";

function Home() {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const [trending, setTrending] = useState([]);
  const [offerIndex, setOfferIndex] = useState(0);

  const offerImages = ["/images/offer1.png", "/images/offer2.png"]; // place in public/images

  useEffect(() => {
    api.get("banners/")
      .then((res) => setBanners(res.data))
      .catch((err) => console.error(err));

    api.get("trending/")
      .then((res) => setTrending(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Offer banner auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setOfferIndex((prev) => (prev + 1) % offerImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    api.get("banners/")
      .then((res) => setBanners(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (banners.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % banners.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [banners]);

  return (
    <div className="home">

      {/* 🔹 Banner Section */}
      <div className="banner-container">
        {banners.length > 0 && (
          <div className="banner-card">
            <img
              src={banners[currentIndex].image}
              alt={banners[currentIndex].title}
              className="banner-img"
            />
          </div>
        )}
      </div>

      {/* 🔹 Overview Section */}
      <section className="overview">
        <h2>Overview</h2>
        <p>
          "Explore our curated selection of high-quality shoes for every occasion. 
          From durable athletic shoes designed for peak performance to stylish casual sneakers 
          and elegant dress shoes, we offer a diverse range of footwear to suit your needs. 
          Our user-friendly interface makes it easy to browse our collection and find the perfect pair, 
          while detailed product descriptions and high-quality images ensure you make an informed decision. 
          Join our community of style and discover your next favorite shoe!"
        </p>
      </section>

      {/* 🔹 What are you looking for Section */}
      <section className="categories">
        <h2>What are you looking for?</h2>
        <div className="category-grid">
          <div className="category-card" onClick={() => navigate("/men")}>
            <img src="/images/men.png" alt="Mens" />
            <h3>Mens</h3>
          </div>
          <div className="category-card" onClick={() => navigate("/women")}>
            <img src="/images/women.png" alt="Womens" />
            <h3>Womens</h3>
          </div>
          <div className="category-card" onClick={() => navigate("/kids")}>
            <img src="/images/kids.png" alt="Kids" />
            <h3>Kids</h3>
          </div>
        </div>
      </section>

      
      {/* 🔹 New & Trending Section */}
      <h2 className="trending-heading">New & Trending</h2>
      <div className="trending-container">
        {trending.slice(0, 8).map((item) => (
          <div key={item.id} className="trending-card">
            <div className="image-box">
              <img src={item.image} alt={item.name} />
            </div>
            <h3 className="product-name">{item.name}</h3>
            <p className="product-sub">{item.sub_name}</p>
            <p className="product-price">MRP: ₹ {item.price}</p>
          </div>
        ))}
      </div>

      {/* 🔹 Offer Banner Slider */}
      <div className="offer-banner">
        <img src={offerImages[offerIndex]} alt="Offer" />
      </div>

      
    </div>

    

    
  );
}

export default Home;
