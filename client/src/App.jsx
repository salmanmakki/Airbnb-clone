import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Home from "./pages/Home/Home";
import Room from "./pages/Room/Room";
import Experience from "./pages/Experience/Experience";
import Service from "./pages/Service/Service";
import Hero from "./components/hero/Hero";
import Host from "./pages/Host/Host";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";

function App() {
  const [listings, setListings] = useState([]);


  useEffect(() => {
    fetch("/api/listings")
      .then((res) => res.json())
      .then((data) => setListings(data))
      .catch((err) => console.error("Error fetching listings:", err));
  }, []);

  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/host" element={<Host />} />
        <Route path="/" element={<Home listings={listings} />} />
        <Route path="/rooms/:id" element={<Room />} />
        <Route path="/hero" element={<Hero />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/service" element={<Service />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
