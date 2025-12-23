import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <h1 className="logo">🏠 Hall Management System</h1>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <div className="auth-buttons">
            <Link to="/login"><button className="login-btn">Login</button></Link>
            <Link to="/signup"><button className="signup-btn">Sign Up</button></Link>
          </div>
        </div>
      </nav>

      <section className="hero">
        <h2>Manage Your Hall Effortlessly</h2>
        <p>A digital solution for students and administrators to manage room allocations, track records, and ensure smooth hall operations.</p>
      </section>

      <section id="features" className="features">
        <h3>Key Features</h3>
        <div className="feature-container">
          <div className="feature-card">
            <h4>🧾 Room Allocation</h4>
            <p>Assign and track student room allocations easily and update in real time.</p>
          </div>
          <div className="feature-card">
            <h4>👩‍🎓 Student Records</h4>
            <p>Maintain a database of students with room numbers, contact info, and status.</p>
          </div>
          <div className="feature-card">
            <h4>🔐 Admin Dashboard</h4>
            <p>Admins can log in, manage data, and view hall analytics securely.</p>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <h3>About the Project</h3>
        <p>The Hall Management System is designed to digitize hostel management. It helps administrators handle student room assignments and keep records efficiently, simplifying hall operations through modern web technology.</p>
      </section>

      <section id="contact" className="contact">
        <h3>Contact Us</h3>
        <p>Have questions? Reach out to the development team.</p>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Hall Management System | Developed by Afsana Khanam
      </footer>
    </div>
  );
}
