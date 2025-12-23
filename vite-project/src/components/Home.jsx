import PropTypes from 'prop-types';
import { Link } from 'react-router-dom'; // Importante para la navegación
import '../styles/Home.css'; 

export default function Home({ saludo, descripcion }) {
  return (
    <section className="container mt-4">
      <h1 className="text-center mb-4">{saludo}</h1>
      
      <div id="carouselExample" className="carousel slide shadow-lg rounded overflow-hidden" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/asset/img/Imginicio.jpg" className="d-block w-100" alt="LogoInicio1" />
          </div>
          <div className="carousel-item">
            <img src="/asset/img/Imginicio2.jpg" className="d-block w-100" alt="LogoInicio2" />
          </div>
          <div className="carousel-item">
            <img src="/asset/img/Imginicio3.jpg" className="d-block w-100" alt="LogoInicio3" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <div className="mt-5 p-4 bg-dark text-white rounded text-center">
        <p className="lead">{descripcion}</p>
        
        {/* NUEVO BOTÓN AQUÍ */}
        <div className="mt-4">
          <Link to="/ventas" className="btn-gamer-home">
            VER OFERTAS IMPERDIBLES
          </Link>
        </div>
      </div>
    </section>
  );
}

Home.propTypes = {
  saludo: PropTypes.string.isRequired,
  descripcion: PropTypes.string.isRequired
};