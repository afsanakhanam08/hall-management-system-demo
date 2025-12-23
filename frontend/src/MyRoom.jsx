import React from "react";
import "./MyRoom.css";

export default function MyRoom() {
  const userName = localStorage.getItem("userName") || "User";

  return (
    <div className="room-container">
      <h2>🏠 My Room</h2>

      <div className="room-card">
        <p><strong>Student Name:</strong> {userName}</p>
        <p><strong>Room No:</strong> 203-B</p>
        <p><strong>Floor:</strong> 2nd Floor</p>
        <p><strong>Hall:</strong> BAIUST Hall</p>
        <p><strong>Status:</strong> Active</p>
      </div>
    </div>
  );
}
