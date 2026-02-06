import { useEffect, useState } from "react";
import {
  getBookings,
  deleteBooking,
  clearBookings,
} from "../data/bookings";
import "./mybookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  const handleDelete = (index) => {
    deleteBooking(index);
    setBookings(getBookings());
  };

  const handleClearAll = () => {
    clearBookings();
    setBookings([]);
  };

  return (
    <div className="mybookings-page">
      <h1>My Bookings</h1>

      <button onClick={handleClearAll}>
        Clear All Bookings
      </button>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <div className="booking-grid">
          {bookings.map((b, index) => (
            <div key={index} className="booking-card">
              <h3>{b.worker.name}</h3>
              <p><strong>Service:</strong> {b.worker.category}</p>
              <p><strong>Date:</strong> {b.date}</p>
              <p><strong>Problem:</strong> {b.problem}</p>
              <p><strong>Address:</strong> {b.address}</p>

              <button onClick={() => handleDelete(index)}>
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
