import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar/Navbar";
import Club from "./pages/Club/Club";
import Escuela from "./pages/Escuela/Escuela";
import Blog from "./pages/Blog/Blog";
import Contacto from "./pages/Contacto/Contacto";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Club />} /> {/* Ruta principal */}
        <Route path="/club" element={<Club />} />
        <Route path="/escuela" element={<Escuela />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </Router>
  );
}

export default App;

