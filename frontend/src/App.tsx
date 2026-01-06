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

import MasInfo1 from "./pages/MasInfo1";
import MasInfo2 from "./pages/MasInfo2";
import MasInfo3 from "./pages/MasInfo3";
import MasInfo4 from "./pages/MasInfo4";
import MasInfo5 from "./pages/MasInfo5";
import MasInfo6 from "./pages/MasInfo6";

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

        <Route path="/mas-info-1" element={<MasInfo1 />} />
        <Route path="/mas-info-2" element={<MasInfo2 />} />
        <Route path="/mas-info-3" element={<MasInfo3 />} />
        <Route path="/mas-info-4" element={<MasInfo4 />} />
        <Route path="/mas-info-5" element={<MasInfo5 />} />
        <Route path="/mas-info-6" element={<MasInfo6 />} />

      </Routes>
    </>
  );
}

export default App;
