import { useEffect, useState } from "react";
import "./mybookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const fetchBookings = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("http://localhost:5000/api/booking");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load bookings");
      }

      setBookings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/booking/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete booking");
      }

      setActionMessage("Booking deleted successfully!");
      setTimeout(() => setActionMessage(""), 3000);
      fetchBookings();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleClearAll = async () => {
    if (bookings.length === 0) return;

    if (!window.confirm("Are you sure you want to clear all bookings?")) {
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/booking", {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to clear bookings");
      }

      setBookings([]);
      setActionMessage("All bookings cleared successfully!");
      setTimeout(() => setActionMessage(""), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mybookings-page">
      <h1>My Bookings</h1>

      {actionMessage && <div className="bookings-success-banner">{actionMessage}</div>}
      {error && <div className="bookings-error-banner">{error}</div>}

      <button onClick={handleClearAll} className="clear-btn" disabled={bookings.length === 0}>
        Clear All Bookings
      </button>

      {loading ? (
        <p className="loading-text">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <div className="booking-grid">
          {bookings.map((b) => (
            <div key={b._id || b.id} className="booking-card">
              <h3>{b.worker?.name || "Assigned Worker"}</h3>
              <p><strong>Service:</strong> {b.worker?.category || "General Service"}</p>
              <p><strong>Customer:</strong> {b.name}</p>
              <p><strong>Phone:</strong> {b.phone}</p>
              <p><strong>Date:</strong> {b.date}</p>
              <p><strong>Problem:</strong> {b.problem || "N/A"}</p>
              <p><strong>Address:</strong> {b.address}</p>
              <p><strong>Status:</strong> <span className={`status-${b.status || "pending"}`}>{b.status || "pending"}</span></p>

              <button onClick={() => handleDelete(b._id || b.id)} className="delete-btn">
                Delete Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
