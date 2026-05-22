
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Clients from "./components/Clients";
import Footer from "./components/Footer";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="main-container">
      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Projects />
              <Services />
              <Clients />
              <Footer />
            </>
          }
        />

        {/* ABOUT PAGE */}
        <Route path="/about" element={<h1>About Page</h1>} />

        {/* WORK PAGE */}
        <Route path="/work" element={<h1>Work Page</h1>} />

        {/* SERVICES PAGE */}
        <Route path="/services" element={<h1>Services Page</h1>} />

        {/* CONTACT PAGE */}
        <Route path="/contact" element={<h1>Contact Page</h1>} />

      </Routes>
    </div>
  );
}

export default App;