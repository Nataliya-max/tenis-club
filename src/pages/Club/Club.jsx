// src/components/Club/Club.js
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import "./Club.css";

import clubData from "./ClubData";

export default function Club() {
  const navigate = useNavigate();

  const irAEscuela = () => {
    navigate("/escuela");
  };

  return (
    <>
      <Navbar />
      <div className="club-hero">
        {/* Fondo portada */}
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${clubData.portada})` }}
        ></div>

        <div className="club-content">
    
          {/* Imagen adolescentes */}
          <motion.div
            className="club-adolescentes"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            onClick={irAEscuela}
            style={{ cursor: "pointer" }}
          >
            <img
              src={clubData.adolescentes.src}
              alt={clubData.adolescentes.alt}
              className="adolescentes-img"
            />
            <p>{clubData.adolescentes.texto}</p>
          </motion.div>

          {/* Texto principal */}
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h1>El deporte es la mejor aventura </h1>
            <h2 className="text">{clubData.cita}</h2>

            {/* Bloques inferiores */}
            <motion.div
              className="club-subblocks"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {clubData.subblocks.map((item) => (
                <div
                  key={item.id}
                  className="subblock"
                  onClick={irAEscuela}
                  style={{ cursor: "pointer" }}
                >
                  <img src={item.src} alt={item.alt} className="subblock-img" />
                  <p>{item.texto}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
