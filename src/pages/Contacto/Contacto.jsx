import React from "react";
import { motion } from "framer-motion";
import "./Contacto.css";
import fondo from "../../assets/mayores.jpg";

export default function Contacto() {
  return (
    <div
      className="contacto-container"
      style={{
        backgroundImage: `url(${fondo})`,
      }}
    >
      <div className="contacto-overlay" />

      <motion.div
        className="contacto-form-card"
        initial={{ opacity: 0, x: 300 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h2 className="contacto-title">Contáctanos</h2>
        <p className="contacto-subtitle">
          ¿Quieres más información sobre clases o inscripciones?<br />
          Envíanos tu consulta y te responderemos a la brevedad.
        </p>

        <form className="contacto-form">
          <div className="form-group">
            <label>Nombre</label>
            <input type="text" placeholder="Tu nombre" required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="tu@email.com" required />
          </div>

          <div className="form-group">
            <label>Mensaje</label>
            <textarea rows="4" placeholder="Escribe tu mensaje..." required />
          </div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px #f59e0b" }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="contacto-btn"
          >
            Enviar mensaje
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

