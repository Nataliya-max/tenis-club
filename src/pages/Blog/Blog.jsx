import React from "react";
import { motion } from "framer-motion";
import "./Blog.css";
import blogData from "./BlogData";

export default function Blog() {
  return (
    <div className="blog-container">
      <h2 className="blog-title">🗞️ Artículos y Noticias</h2>

      {blogData.map((articulo, index) => (
        <motion.article
          key={articulo.id}
          className={`blog-article ${index % 2 === 0 ? "normal" : "reverse"}`}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Si tiene dos imágenes */}
          {articulo.imgLeft ? (
            <>
              <img src={articulo.imgLeft} alt="imagen izquierda" className="blog-img side" />
              <div className="blog-text center">
                <h3>{articulo.titulo}</h3>
                <p>{articulo.texto}</p>
              </div>
              <img src={articulo.imgRight} alt="imagen derecha" className="blog-img side" />
            </>
          ) : (
            <>
              <img src={articulo.img} alt={articulo.titulo} className="blog-img main" />
              <div className="blog-text">
                <h3>{articulo.titulo}</h3>
                <p>{articulo.texto}</p>
              </div>
            </>
          )}
        </motion.article>
      ))}
    </div>
  );
}
