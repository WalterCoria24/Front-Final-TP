import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export default function GridItem({ imagen, nombre, precio }) {
  return (
    <div className="grid-item">
      <div className="img-container">
        <img src={imagen} alt={nombre} />
      </div>
      <div className="info-container">
        <h3>{nombre}</h3>
        <p className="precio-tag">${precio.toLocaleString('es-AR')}</p>
        
        <div className="btn-buy-wrapper">
          <Link 
            to="/contacto" 
            state={{ productoNombre: nombre, precio: precio }} 
            className="btn-buy"
          >
            Finalizar Compra
          </Link>
        </div>
      </div>
    </div>
  );
}

GridItem.propTypes = {
  imagen: PropTypes.string.isRequired,
  nombre: PropTypes.string.isRequired,
  precio: PropTypes.number.isRequired
};