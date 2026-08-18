import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WorkerList from "./pages/workerList";
import WorkerDetails from "./pages/WorkerDetails";
import BookWorker from "./pages/BookWorker";
import Admin from "./pages/Admin";
import MyBookings from "./pages/MyBookings";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/workers/:category" element={<WorkerList />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/worker/:id" element={<WorkerDetails />} />
          <Route path="/book/:id" element={<BookWorker />} />
          <Route path='/services' element={<Services />} />
          <Route path='/about' element={<About />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;