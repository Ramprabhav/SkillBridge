// Load existing bookings from localStorage
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

// Function to add booking
export const addBooking = (booking) => {
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
};

// Function to get all bookings
export const getBookings = () => {
  return JSON.parse(localStorage.getItem("bookings")) || [];
};
// Delete booking by index
export const deleteBooking = (index) => {
  const current = JSON.parse(localStorage.getItem("bookings")) || [];
  current.splice(index, 1);
  localStorage.setItem("bookings", JSON.stringify(current));
};
export const clearBookings = () => {
  localStorage.removeItem("bookings");
};

