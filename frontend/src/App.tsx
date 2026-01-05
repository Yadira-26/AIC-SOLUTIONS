import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";


import Web from "./pages/services/Web";
import Mobile from "./pages/services/Mobile";
import Consulting from "./pages/services/Consulting";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<About />} />

        {/* Servicios */}
        <Route path="/servicios" element={<Services />} />
        <Route path="/servicios/web" element={<Web />} />
        <Route path="/servicios/movil" element={<Mobile />} />
        <Route path="/servicios/consultoria" element={<Consulting />} />

        <Route path="/proyectos" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contacto" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
