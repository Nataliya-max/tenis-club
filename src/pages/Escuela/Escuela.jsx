// Escuela.jsx
import React from "react";
import { motion } from "framer-motion";
import "./Escuela.css";
import escuelaData from "./EscuelaData"; // array de objetos con {id, titulo, img, texto}

export default function Escuela() {
  return (
    <div className="main-container">
      {escuelaData.map((item) => (
        <motion.div
          key={item.id}
          className="block-pretenis"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }} // se anima cuando 30% está en viewport
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <img src={item.img} alt={item.titulo} className="subblock-image" />
          <h3 className="title-block">{item.titulo}</h3>
          <p className="par">{item.texto}</p>
        </motion.div>
      ))}
    </div>
  );
}
