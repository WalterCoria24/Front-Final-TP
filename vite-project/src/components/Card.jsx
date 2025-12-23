import PropTypes from 'prop-types';

export default function Card({ imagen, titulo, descripcion }) {
  return (
    <div className="Cards-hijo">
      <img src={imagen} alt={titulo} />
      <h3>{titulo}</h3>
      <div>
        <p>{descripcion}</p>
      </div>
    </div>
  );
}

Card.propTypes = {
  imagen: PropTypes.string.isRequired,
  titulo: PropTypes.string.isRequired,
  descripcion: PropTypes.string.isRequired
};