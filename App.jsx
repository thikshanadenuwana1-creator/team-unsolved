import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BackgroundVideo from './components/BackgroundVideo.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'
import Admin from './pages/Admin.jsx'

export default function App() {
  return (
    <BrowserRouter>
      {/* Persistent background video: mounted ONCE for the whole app,
          stays behind every page and keeps playing between sections. */}
      <BackgroundVideo />
      <div className="app-content">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
