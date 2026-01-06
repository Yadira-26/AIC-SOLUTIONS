import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [openServices, setOpenServices] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <Link to="/" className="logo">
          <img src={logo} alt="Logo de la empresa" />
        </Link>

        <nav>
          <ul className="nav-links">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/nosotros">Sobre Nosotros</Link></li>

            {/* DROPDOWN solo se abre al hacer clic */}
            <li className="dropdown">
              <span 
                className="dropdown-title" 
                onClick={() => setOpenServices(!openServices)}
                style={{cursor: 'pointer'}}
              >
                Servicios <span className="arrow">▼</span>
              </span>

              {openServices && (
                <ul className="dropdown-menu active">
                  <li><Link to="/servicios/web">Desarrollo Web</Link></li>
                  <li><Link to="/servicios/movil">Apps Móviles</Link></li>
                  <li><Link to="/servicios/consultoria">Consultoría</Link></li>
                </ul>
              )}
            </li>

            <li><Link to="/proyectos">Proyectos</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
