// src/components/Club/ClubData.jsx
import portada from "../../assets/portada.jpg";
import adolescentes from "../../assets/adolescentes.jpg";
import ninos from "../../assets/ninas.jpg";
import mayores from "../../assets/mayores.jpg";
import equipo from "../../assets/equipo.jpg";

const clubData = {
  portada,
  adolescentes: {
    src: adolescentes,
    alt: "Adolescentes jugando tenis",
    texto: "Clases para todas las edades",
  },
  cita: `“El deporte tiene el poder de cambiar el mundo. 
  Tiene el poder de inspirar, de unir a la gente como pocas cosas lo hacen. 
  Habla a los jóvenes en un lenguaje que entienden. 
  El deporte puede crear esperanza donde antes sólo había desesperanza.” 
  — Nelson Mandela`,
  subblocks: [
    { id: "ninos", src: ninos, alt: "Niños", texto: "Pre - tenis" },
    { id: "mayores", src: mayores, alt: "Mayores", texto: "Adultos" },
    { id: "equipo", src: equipo, alt: "Equipo", texto: "Competición" },
  ],
};

export default clubData;
