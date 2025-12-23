import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Ventas from './components/Ventas'; 
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

import './styles/App.css'; 

function App() {
  const homeData = {
    saludo: "Bienvenidos a Vip Gamer",
    descripcion: "Bienvenido a Vip Gamer, el epicentro del hardware de alto rendimiento. Nos especializamos en equipar a jugadores y creadores de contenido con la tecnología más avanzada del mercado. Desde periféricos con respuesta ultra rápida hasta componentes de última generación, nuestra misión es potenciar tu nivel. No solo vendemos hardware, construimos tu ventaja competitiva. ¡Elevá tu juego con Vip Gamer!"
  };

  return (
    <Router>
      <Navbar />
      <main style={{ minHeight: '80vh' }}> 
        <Routes>
          <Route 
            path="/" 
            element={<Home saludo={homeData.saludo} descripcion={homeData.descripcion} />} 
          />
          <Route path="/ventas" element={<Ventas />} />
          <Route path="/productos" element={<Gallery />} />
          <Route path="/contacto" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;