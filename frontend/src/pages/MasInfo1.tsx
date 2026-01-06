import { useNavigate } from "react-router-dom";

// imágenes (ajusta nombres si cambian)
import img1 from "../assets/info1-1.png";
import img2 from "../assets/info1-2.jpg";
import img3 from "../assets/info1-3.png";
import img4 from "../assets/info1-4.jpg";

const MasInfo1 = () => {
  const navigate = useNavigate();

  return (
    <section className="masinfo-page">

      {/* Flecha volver */}
      <button className="back-button" onClick={() => navigate("/")}>
        ← Volver al inicio
      </button>

      {/* Título */}
      <h1 className="masinfo-title">Historias del día a día</h1>

      {/* BLOQUE 1 */}
      <div className="story-block left">
        <img src={img1} alt="Instalación en universidad" />
        <div className="story-text">
          <p>
            Nuestro equipo se puso manos a la obra en la Universidad San Pablo,
            donde instaló con precisión los conductos que llevan la energía a cada rincón.
            Con un trabajo impecable, garantizamos que estudiantes y docentes tengan
            la conexión perfecta.
          </p>
        </div>
      </div>

      {/* BLOQUE 2 */}
      <div className="story-block right">
        <img src={img2} alt="Mantenimiento bombas diésel" />
        <div className="story-text">
          <p>
            Nuestro experto realiza un mantenimiento detallado a una máquina de bombas
            de inyección diésel. Con cada conexión y revisión, garantizamos el máximo
            rendimiento y la fiabilidad de tus equipos, prolongando su vida útil y
            manteniendo tu operación siempre en marcha.
          </p>
        </div>
      </div>

      {/* BLOQUE 3 (ancho completo) */}
      <div className="story-block full">
        <img src={img3} alt="Tablero PLC" />
        <div className="story-text center">
          <p>
            En esta imagen, un tablero PLC cobra vida. Con una meticulosa programación
            y un cableado impecable, creamos el sistema nervioso que controla y optimiza
            tus procesos. Nos encargamos de que cada componente funcione en perfecta
            sincronía, garantizando la eficiencia, seguridad y el control total de tu operación.
          </p>
        </div>
      </div>

      {/* BLOQUE 4 */}
      <div className="story-block left">
        <img src={img4} alt="Bomba hidráulica" />
        <div className="story-text">
          <p>
            En el corazón de cada ciclo de trabajo de la troqueladora puente, se encuentra
            la bomba hidráulica, un componente crítico que nuestro experto revisa con dedicación.
            Este mantenimiento asegura fuerza, precisión y un entorno de trabajo seguro,
            prolongando la vida útil de la maquinaria.
          </p>
        </div>
      </div>

      <div className="info-extra">

        {/* TÍTULO CENTRADO ENTRE LOS DOS CUADROS */}
        <h2 className="extra-title">
          ¿Cuál es el mantenimiento de puestas a tierra y certificación?
        </h2>

        {/* CONTENEDOR DE LOS DOS CUADROS */}
        <div className="videos-grid">

          {/* CUADRO 1 */}
          <div className="video-card">
            <p>
              El mantenimiento de puestas a tierra es un proceso crucial para garantizar
              la seguridad de personas y equipos. Incluye inspección visual, medición de
              resistencia eléctrica y aplicación de químicos, permitiendo emitir una
              certificación oficial del sistema.
            </p>

            <iframe
              src="https://www.youtube.com/embed/amFvp847K44"
              title="Mantenimiento de puesta a tierra"
              allowFullScreen
            ></iframe>
          </div>

          {/* CUADRO 2 */}
          <div className="video-card">
            <p>
              La hidráulica y la neumática industrial transforman la energía de fluidos
              en movimiento y fuerza. Son claves en automatización, construcción y
              manufactura, elevando la eficiencia, precisión y seguridad operativa.
            </p>

            <iframe
              src="https://www.youtube.com/embed/gbQ3JBcjHFI"
              title="Hidráulica y neumática industrial"
              allowFullScreen
            ></iframe>
          </div>

        </div>
      </div>

    </section>
  );
};

export default MasInfo1;
