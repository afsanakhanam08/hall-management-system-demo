import React, { useState, useEffect } from "react";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState({ name: "", email: "", room: "203-B" });

  useEffect(() => {
    const name = localStorage.getItem("userName") || "User";
    const email = localStorage.getItem("userEmail") || "user@example.com";
    setUser({ ...user, name, email });
  }, []);

  return (
    <div className="profile-container">
      <h2>My Profile</h2>
      <div className="profile-card">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Room No:</strong> {user.room}</p>
        <button className="edit-btn">Edit Profile</button>
      </div>
    </div>
  );
}
