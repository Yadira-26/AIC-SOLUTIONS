import { Link } from "react-router-dom";

// Importar imágenes
import img1 from "../assets/home1.jpg";
import img2 from "../assets/home2.jpg";
import img3 from "../assets/home3.jpg";
import img4 from "../assets/home4.png";
import img5 from "../assets/home5.png";
import img6 from "../assets/home6.png";


const Home = () => {
  return (
    <section className="home-background">

    <section className="home-grid">
      {/* Sección 1 */}
      <div className="home-section">
        <div className="home-content">
          <h2>Instrumenta industrial</h2>
          <p>Descripción de la sección 1.</p>
          <Link to="/mas-info-1" className="home-button">Más información</Link>
        </div>
        <img src={img1} alt="Imagen 1" />
      </div>

      {/* Sección 2 */}
      <div className="home-section">
        <div className="home-content">
          <h2>Compresores de aire y bombas hidráulicas</h2>
          <p>Descripción de la sección 2.</p>
          <Link to="/mas-info-2" className="home-button">Más información</Link>
        </div>
        <img src={img2} alt="Imagen 2" />
      </div>

      {/* Sección 3 */}
      <div className="home-section">
        <div className="home-content">
          <h2>Puestas a tierra y certificación</h2>
          <p>Descripción de la sección 3.</p>
          <Link to="/mas-info-3" className="home-button">Más información</Link>
        </div>
        <img src={img3} alt="Imagen 3" />
      </div>

      {/* Sección 4 */}
      <div className="home-section">
        <div className="home-content">
          <h2>Electricidad y electrónica industrial</h2>
          <p>Descripción de la sección 4.</p>
          <Link to="/mas-info-4" className="home-button">Más información</Link>
        </div>
        <img src={img4} alt="Imagen 4" />
      </div>

      {/* Sección 5 */}
      <div className="home-section">
        <div className="home-content">
          <h2>Hidráulica y neumática industrial</h2>
          <p>Descripción de la sección 5.</p>
          <Link to="/mas-info-5" className="home-button">Más información</Link>
        </div>
        <img src={img5} alt="Imagen 5" />
      </div>

      {/* Sección 6 */}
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

  );
};

export default Home;