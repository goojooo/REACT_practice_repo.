import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // Optional: for custom styles

const Home = () => {
  return (
    <div className="home-container">
      <nav className="navbar">
        <h2>🚿 Car Wash Booking</h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/admin-login">Admin Login</Link>
          
        </div>
      </nav>

      <main className="main-content">
        <h1>Welcome to Car Wash Booking App 🚗💦</h1>
        <p>Book your vehicle wash slot easily, fast and hassle-free.</p>
        <div className="cta-buttons">
          <Link to="/login" className="btn">Login</Link>
          <Link to="/register" className="btn">Register</Link>
          <Link to="/admin-login" className="btn">Admin Login</Link>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2025 Car Wash Center. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
