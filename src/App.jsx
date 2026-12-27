
import { BrowserRouter, Routes, Route } from "react-router-dom";

import BackgroundVideo from "./components/BackgroundVideo";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Watermark from "./components/Watermark";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import Login from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>
      <BackgroundVideo />

      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>

        <Footer />
        <Watermark />
      </div>
    </BrowserRouter>
  );
}

