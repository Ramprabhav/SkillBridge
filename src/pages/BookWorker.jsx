import { useParams, useNavigate } from "react-router-dom";
import workers from "../data/workers";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "./book.css";

function BookWorker() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const worker = workers.find((w) => w.id === parseInt(id));

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: "",
    address: "",
    date: "",
    problem: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          worker,
          name: form.name,
          phone: form.phone,
          address: form.address,
          date: form.date,
          problem: form.problem,
          user: user?._id || user?.id || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create booking.");
      }

      setSuccess("Booking created successfully!");
      setTimeout(() => {
        navigate("/my-bookings");
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!worker) return <h2>Worker not found</h2>;

  return (
    <div className="book-page">
      <h1>Book {worker.name}</h1>

      {error && <div className="booking-error-msg">{error}</div>}
      {success && <div className="booking-success-msg">{success}</div>}

      <form onSubmit={handleSubmit} className="book-form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Your Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Your Address"
          value={form.address}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <textarea
          name="problem"
          placeholder="Describe your problem"
          value={form.problem}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}

export default BookWorker;
