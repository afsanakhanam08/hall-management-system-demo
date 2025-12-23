import React from "react";
import "./Notices.css";

export default function Notices() {
  const notices = [
    {
      id: 1,
      title: "Hall Fee Payment Deadline",
      date: "10 Jan 2026",
      description: "All students must complete hall fee payment before the deadline."
    },
    {
      id: 2,
      title: "Room Inspection",
      date: "31 Dec 2025",
      description: "Room inspection will be conducted floor-wise from 10 AM."
    },
    {
      id: 3,
      title: "Holiday Notice",
      date: "25 Dec 2025",
      description: "Hall will remain closed during the public holiday."
    }
  ];

  return (
    <div className="notice-container">
      <h2>📢 Hall Notices</h2>

      <div className="notice-list">
        {notices.map((notice) => (
          <div className="notice-card" key={notice.id}>
            <h4>{notice.title}</h4>
            <span>{notice.date}</span>
            <p>{notice.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
