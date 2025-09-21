import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = () => {
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email)) {
      setMessage("Thanks for subscribing!!");
      setEmail("");
      setTimeout(() => setMessage(""), 2000); // Hide after 2 seconds
    } else {
      setMessage("Please enter a valid email!");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: Contact */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <p>We'd love to hear from you!</p>
          <p>Landline : XXXXXXXXXXXX</p>
          <p>WhatsApp : 91XXXXXXXXXX</p>
          <p>Email : steppu@gmail.com</p>
          <p>Address: 2/38, yyyyyyyyyy</p>
          <p>Tenkasi, Tamilnadu, India.</p>
        </div>

        {/* Column 2: Shop */}
        <div className="footer-col">
          <h3>Shop</h3>
          <ul>
            <li><Link to="/women">New in</Link></li>
            <li><Link to="/women">Women</Link></li>
            <li><Link to="/men">Men</Link></li>
            <li><Link to="/women">Accessories</Link></li>
            <li><Link to="/women">Heels</Link></li>
            <li><Link to="/about">About us</Link></li>
          </ul>
        </div>

        {/* Column 3: Info */}
        <div className="footer-col">
          <h3>Info</h3>
          <ul>
            <li><Link to="/about">Search</Link></li>
            <li><Link to="/about">Return & Exchange Policy</Link></li>
            <li><Link to="/about">Privacy Policy</Link></li>
            <li><Link to="/about">Terms of Service</Link></li>
            <li><Link to="/about">Shipping Policy</Link></li>
            <li><Link to="/about">Blogs</Link></li>
          </ul>
        </div>

        {/* Column 4: Social Media */}
        <div className="footer-col">
          <h3>Social Media</h3>
          <div className="social-icons">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
              <img src="/images/fb.png" alt="Facebook" />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              <img src="/images/insta.png" alt="Instagram" />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer">
              <img src="/images/twitter.png" alt="Twitter" />
            </a>
            <a href="https://www.meta.com" target="_blank" rel="noreferrer">
              <img src="/images/meta.png" alt="Meta" />
            </a>
          </div>
        </div>

        {/* Column 5: Subscribe */}
        <div className="footer-col subscribe">
          <h3>Lets stay in touch !</h3>
          <p>Sign up for exclusive offers, original stories, events and more.</p>
          <label>Email id</label>
          <input
            type="text"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={handleSubscribe}>Subscribe</button>
          {message && (
            <p className={`subscribe-message ${message.includes("Thanks") ? "success" : "error"}`}>
              {message}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
