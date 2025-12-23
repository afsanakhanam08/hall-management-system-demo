import React, { useState } from "react";
import "./Complaints.css";

export default function Complaints() {
  const [complaint, setComplaint] = useState("");
  const [complaintsList, setComplaintsList] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (complaint.trim() === "") return;

    setComplaintsList([
      ...complaintsList,
      {
        id: Date.now(),
        text: complaint,
        date: new Date().toLocaleDateString()
      }
    ]);

    setComplaint("");
  };

  return (
    <div className="complaint-container">
      <h2>📝 Complaints</h2>

      <form className="complaint-form" onSubmit={handleSubmit}>
        <textarea
          placeholder="Write your complaint here..."
          value={complaint}
          onChange={(e) => setComplaint(e.target.value)}
        ></textarea>

        <button type="submit">Submit Complaint</button>
      </form>

      <div className="complaint-list">
        {complaintsList.length === 0 ? (
          <p className="no-complaint">No complaints submitted yet.</p>
        ) : (
          complaintsList.map((item) => (
            <div className="complaint-card" key={item.id}>
              <p>{item.text}</p>
              <span>📅 {item.date}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
