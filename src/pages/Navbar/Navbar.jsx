import React, { useState } from 'react';
import { NavLink } from "react-router-dom";
import './Navbar.css';
import tennisBall from "../../assets/tennis-ball.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className={`logo ${menuOpen ? 'logo-center' : ''}`}>
          <img src={tennisBall} alt="Tennis Ball" className="tennis-ball"/>
          <h2>Club de tenis Mariola</h2>
        </div>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li>
            <NavLink 
              to="/club" 
              className={({ isActive }) => isActive ? "active-link" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Club
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/escuela" 
              className={({ isActive }) => isActive ? "active-link" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Escuela
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/blog" 
              className={({ isActive }) => isActive ? "active-link" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contacto" 
              className={({ isActive }) => isActive ? "active-link" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Contacto
            </NavLink>
          </li>
        </ul>

        <div className={`hamburger ${menuOpen ? 'toggle' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
}
