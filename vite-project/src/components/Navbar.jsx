import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  return (
    <header>
      <nav>
        <Link to="/">
          <img src="/asset/img/Home.png" alt="Home" />
        </Link>
        <ul className="dm-serif-text-regular-italic">
          <li>
            <Link to="/"><i className="fa-solid fa-house"></i></Link>
          </li>
          <li>
            <Link to="/ventas"><i className="fa-solid fa-cart-shopping"></i></Link>
          </li>
          <li>
            <Link to="/productos"><i className="fa-solid fa-headset"></i></Link>
          </li>
          <li>
            <Link to="/contacto"><i className="fa-solid fa-phone"></i></Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}