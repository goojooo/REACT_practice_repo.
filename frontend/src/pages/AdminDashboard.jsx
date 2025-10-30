import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/bookings");
      setBookings(res.data);
    } catch (error) {
      console.error("Failed to fetch bookings", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/admin/bookings/${id}`);
      alert("Booking cancelled");
      fetchBookings(); // Refresh list
    } catch (err) {
      console.error(err);
      alert("Failed to cancel booking");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>📋 All Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>User</th>
              <th style={thStyle}>Vehicle</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Time</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, idx) => (
              <tr key={idx}>
                <td style={tdStyle}>{booking.userId?.email || "Guest"}</td>
                <td style={tdStyle}>{booking.vehicleType}</td>
                <td style={tdStyle}>{booking.date}</td>
                <td style={tdStyle}>{booking.time}</td>
                <td style={tdStyle}>
                  <button
                    onClick={() => handleDelete(booking._id)}
                    style={{
                      backgroundColor: "crimson",
                      color: "#fff",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const thStyle = {
  padding: "10px",
  borderBottom: "2px solid #ccc",
  textAlign: "left"
};

const tdStyle = {
  padding: "8px",
  borderBottom: "1px solid #eee"
};

export default AdminDashboard;
