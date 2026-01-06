import { Link } from "react-router-dom";
import { useRef } from "react";

// Importar imágenes home
import img1 from "../assets/home1.jpg";
import img2 from "../assets/home2.jpg";
import img3 from "../assets/home3.jpg";
import img4 from "../assets/home4.png";
import img5 from "../assets/home5.png";
import img6 from "../assets/home6.png";

// Importar imágenes carrusel
import c1 from "../assets/carrusel1.png";
import c2 from "../assets/carrusel2.png";
import c3 from "../assets/carrusel3.png";
import c4 from "../assets/carrusel4.png";
import c5 from "../assets/carrusel5.png";
import c6 from "../assets/carrusel6.png";
import c7 from "../assets/carrusel7.png";
import c8 from "../assets/carrusel8.png";
import c9 from "../assets/carrusel9.png";
import c10 from "../assets/carrusel10.png";
import c11 from "../assets/carrusel11.png";
import c12 from "../assets/carrusel12.png";

const carouselData = [
  { img: c1, title: "Proyecto industrial", description: "Instalación y mantenimiento" },
  { img: c2, title: "Certificación eléctrica", description: "Normas y seguridad" },
  { img: c3, title: "Puestas a tierra", description: "Mediciones certificadas" },
  { img: c4, title: "Proyecto industrial", description: "Instalación y mantenimiento" },
  { img: c5, title: "Certificación eléctrica", description: "Normas y seguridad" },
  { img: c6, title: "Puestas a tierra", description: "Mediciones certificadas" },
  { img: c7, title: "Proyecto industrial", description: "Instalación y mantenimiento" },
  { img: c8, title: "Certificación eléctrica", description: "Normas y seguridad" },
  { img: c9, title: "Puestas a tierra", description: "Mediciones certificadas" },
  { img: c10, title: "Proyecto industrial", description: "Instalación y mantenimiento" },
  { img: c11, title: "Certificación eléctrica", description: "Normas y seguridad" },
  { img: c12, title: "Puestas a tierra", description: "Mediciones certificadas" },
];

const Home = () => {
  // ✅ Ref bien tipado
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // ✅ Scroll seguro
  const scrollLeft = () => {
    if (!carouselRef.current) return;

    carouselRef.current.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    if (!carouselRef.current) return;

    carouselRef.current.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* ZONA CON FONDO */}
      <section className="home-background">
        <section className="home-grid">

          <div className="home-section">
            <div className="home-content">
              <h2>Instrumenta industrial</h2>
              <p>Descripción de la sección 1.</p>
              <Link to="/mas-info-1" className="home-button">Más información</Link>
            </div>
            <img src={img1} alt="Imagen 1" />
          </div>

          <div className="home-section">
            <div className="home-content">
              <h2>Compresores de aire y bombas hidráulicas</h2>
              <p>Descripción de la sección 2.</p>
              <Link to="/mas-info-2" className="home-button">Más información</Link>
            </div>
            <img src={img2} alt="Imagen 2" />
          </div>

          <div className="home-section">
            <div className="home-content">
              <h2>Puestas a tierra y certificación</h2>
              <p>Descripción de la sección 3.</p>
              <Link to="/mas-info-3" className="home-button">Más información</Link>
            </div>
            <img src={img3} alt="Imagen 3" />
          </div>

          <div className="home-section">
            <div className="home-content">
              <h2>Electricidad y electrónica industrial</h2>
              <p>Descripción de la sección 4.</p>
              <Link to="/mas-info-4" className="home-button">Más información</Link>
            </div>
            <img src={img4} alt="Imagen 4" />
          </div>

          <div className="home-section">
            <div className="home-content">
              <h2>Hidráulica y neumática industrial</h2>
              <p>Descripción de la sección 5.</p>
              <Link to="/mas-info-5" className="home-button">Más información</Link>
            </div>
            <img src={img5} alt="Imagen 5" />
          </div>

          <div className="home-section">
            <div className="home-content">
              <h2>Hidráulica y neumática industrial C</h2>
              <p>Descripción de la sección 6.</p>
              <Link to="/mas-info-6" className="home-button">Más información</Link>
            </div>
            <img src={img6} alt="Imagen 6" />
          </div>

        </section>
      </section>

      {/* ESPACIO */}
      <div className="home-separator"></div>

      {/* ZONA BLANCA - CARRUSEL */}
      <section className="home-carousel">
        <h2 className="carousel-title">Nuestros trabajos y servicios</h2>

        <div className="carousel-wrapper">
          {/* Flecha izquierda */}
          <button className="carousel-arrow left" onClick={scrollLeft}>
            ⟨
          </button>

          <div className="carousel-container" ref={carouselRef}>
            <div className="carousel-track">
              {carouselData.map((item, index) => (
                <div className="carousel-card" key={index}>
                  <div className="carousel-img-wrapper">
                    <img src={item.img} alt={item.title} />
                  </div>

                  <div className="carousel-text">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Flecha derecha */}
          <button className="carousel-arrow right" onClick={scrollRight}>
            ⟩
          </button>
        </div>
      </section>
    </>
  );
};

export default Home;
