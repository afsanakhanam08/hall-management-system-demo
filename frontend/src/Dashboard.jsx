import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const userName = localStorage.getItem("userName") || "User";

  return (
    <div className="dashboard">
      <header className="dashboard-navbar">
        <h2>🏠 Hall Management System</h2>
        <div className="user-info">
          <span>Welcome, {userName}</span>
          <Link to="/login">
            <button className="logout-btn" onClick={() => {
              localStorage.removeItem("userName");
              localStorage.removeItem("userEmail");
            }}>Logout</button>
          </Link>
        </div>
      </header>

      <div className="dashboard-body">
        <aside className="sidebar">
          <ul>
            <li className="active">Dashboard</li>
            <li><Link to="/myroom" style={{ textDecoration: "none", color: "#333" }}>My Room</Link></li>
            <li><Link to="/profile" style={{ textDecoration: "none", color: "#333" }}>Profile</Link></li>
            <li><Link to="/notices" style={{ textDecoration: "none", color: "#333" }}>Notices</Link></li>
            <li><Link to="/complaints" style={{ textDecoration: "none", color: "#333" }}>Complaints</Link></li>
          </ul>
        </aside>

        <main className="dashboard-content">
          <h3>Dashboard Overview</h3>
          <div className="card-container">
            <div className="dashboard-card"><h4>Room No</h4><p>203-B</p></div>
            <div className="dashboard-card"><h4>Hall Status</h4><p>Active</p></div>
            <div className="dashboard-card"><h4>Payment</h4><p>Paid</p></div>
          </div>
          <section className="dashboard-info">
            <h4>Announcements</h4>
            <p>No new announcements available.</p>
          </section>
        </main>
      </div>
    </div>
  );
}
