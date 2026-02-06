import { useParams } from "react-router-dom";
import workers from "../data/workers";
import { useState } from "react";
import "./book.css";
import { addBooking } from "../data/bookings";


function BookWorker() {
  const { id } = useParams();

  const worker = workers.find((w) => w.id === parseInt(id));

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
    problem: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  addBooking({ worker, ...form });

  alert("Booking Successful!");
};


  if (!worker) return <h2>Worker not found</h2>;

  return (
    <div className="book-page">
      <h1>Book {worker.name}</h1>

      <form onSubmit={handleSubmit} className="book-form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Your Phone"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Your Address"
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          onChange={handleChange}
          required
        />

        <textarea
          name="problem"
          placeholder="Describe your problem"
          onChange={handleChange}
          required
        />

        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
}

export default BookWorker;
