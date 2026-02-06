import { getBookings } from "../data/bookings";

function Admin() {
  const bookings = getBookings();

  return (
    <div style={{ padding: "40px" }}>
      <h1>All Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        bookings.map((b, index) => (
          <div key={index} style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px"
          }}>
            <h3>{b.worker.name} ({b.worker.category})</h3>
            <p><strong>Customer:</strong> {b.name}</p>
            <p><strong>Phone:</strong> {b.phone}</p>
            <p><strong>Address:</strong> {b.address}</p>
            <p><strong>Date:</strong> {b.date}</p>
            <p><strong>Problem:</strong> {b.problem}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Admin;
