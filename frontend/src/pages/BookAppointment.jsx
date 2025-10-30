import React, { useState, useEffect } from "react";
import axios from "axios";

const BookAppointment = () => {
  const [vehicleType, setVehicleType] = useState("bike");
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");

  // Fetch slots when date is selected
  const fetchSlots = async () => {
    if (!date) return;

    try {
      const res = await axios.get(`http://localhost:5000/api/booking/slots?date=${date}`);
      setSlots(res.data.availableSlots || []);
      setSelectedSlot(""); // Reset selection on new date
    } catch (err) {
      console.error("Failed to fetch slots:", err);
      setSlots([]);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, [date]);

  const handleBooking = async () => {
    const userId = localStorage.getItem("userId");

    if (!userId) return alert("Please login first");
    if (!selectedSlot) return alert("Please select a time slot");

    try {
      const bookingData = {
        userId,
        vehicleType,
        date,
        time: selectedSlot,
      };
      console.log("Sending booking data:", bookingData);

      const res = await axios.post("http://localhost:5000/api/booking/book", bookingData);
      alert(res.data.message);
      fetchSlots();
    } catch (err) {
      console.error("Booking failed:", err);
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>🧼 Book Your Car Wash Appointment</h2>

      <div style={{ marginBottom: "1rem" }}>
        <label>🚗 Vehicle Type:</label>
        <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
          <option value="bike">Bike</option>
          <option value="car">Car</option>
          <option value="safari">Safari</option>
        </select>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label>📅 Select Date:</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <h4>🕒 Available Time Slots:</h4>
        {slots.length === 0 ? (
          <p style={{ color: "red" }}>No slots available for this date.</p>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {slots.map((slot, index) => (
              <button
                key={index}
                onClick={() => setSelectedSlot(slot)}
                style={{
                  padding: "10px 16px",
                  backgroundColor: selectedSlot === slot ? "#28a745" : "#f1f1f1",
                  color: selectedSlot === slot ? "#fff" : "#000",
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                {slot}
              </button>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <strong>Selected Slot:</strong> {selectedSlot || "None"}
      </div>

      <button
        onClick={handleBooking}
        disabled={!selectedSlot}
        style={{
          padding: "12px 24px",
          backgroundColor: selectedSlot ? "#007bff" : "#999",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: selectedSlot ? "pointer" : "not-allowed",
        }}
      >
        ✅ Book Slot
      </button>
      <a href="/my-bookings" style={{ marginLeft: "20px" }}>📋 My Bookings</a>

    </div>
  );
};

export default BookAppointment;
