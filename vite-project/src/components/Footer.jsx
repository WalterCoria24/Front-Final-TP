import { Link } from 'react-router-dom';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="main-footer">
     
      <div className="footer-marcas">
        <a href="https://redragon.com/" target="_blank" rel="noopener noreferrer">
          <img src="/asset/img/ReddragonLogo.jpg" alt="logo Redragon" />
        </a>
        <a href="https://www.logitech.com/es-ar" target="_blank" rel="noopener noreferrer">
          <img src="/asset/img/LogitechLogo.jpg" alt="logo Logitech" />
        </a>
        <a href="https://www.razer.com/latam-es" target="_blank" rel="noopener noreferrer">
          <img src="/asset/img/RazerLogoimg.jpg" alt="logo Razer" />
        </a>
      </div>

     
      <div className="footer-nav">
        <ul className="dm-serif-text-regular-italic">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/ventas">Ventas</Link></li>
          <li><Link to="/productos">Productos</Link></li>
          <li><Link to="/contactos">Contacto</Link></li>
        </ul>
        <p>© 2025 Vip Gamer - Todos los derechos reservados</p>
      </div>
    </footer>
  );
}