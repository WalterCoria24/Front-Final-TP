import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/contactos.css';

export default function Contact() {
  const location = useLocation();
  const navigate = useNavigate();
  const { productoNombre = '', precio = 0 } = location.state || {};

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    comentario: productoNombre 
      ? `Hola! Quiero comprar el ${productoNombre} ($${precio.toLocaleString('es-AR')})` 
      : '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Pedido de ${productoNombre} enviado con éxito!`);
    navigate("/"); 
  };

  return (
    <main className="contactos">
      <h1>Finalizar Compra</h1>

      <form className="contacto-form" onSubmit={handleSubmit}>
        {productoNombre && (
          <div className="product-badge">
           Estás comprando: <strong>{productoNombre}</strong> <br/>
            Precio: <strong>${precio.toLocaleString('es-AR')}</strong>
          </div>
        )}

        <div className="form-grupo">
          <label>Nombre:</label>
          <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />
        </div>

        <div className="form-grupo">
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="form-grupo">
          <label>Detalle del Pedido:</label>
          <textarea 
            name="comentario" 
            rows="4" 
            value={formData.comentario} 
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="form-grupo buttons">
          <input type="submit" value="Confirmar Pedido" className="btn-confirm" />
          <input type="button" value="Volver" className="btn-cancel" onClick={() => navigate("/productos")} />
        </div>
      </form>
    </main>
  );
}