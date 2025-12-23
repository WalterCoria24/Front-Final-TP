import { Link } from 'react-router-dom';
import Card from './Card'; 
import '../styles/Ventas.css'; 

export default function Ventas() {
  return (
    <main className="ventas-page">
      <h1>Ventas</h1>
      
      <section className="cards-padre">
        <Card 
          imagen="/asset/img/Redragonimg.jpg"
          titulo="Máximo Silencio, Pura Música"
          descripcion="Sumérgete en tu música sin distracciones. Con la cancelación de ruido más avanzada..."
        />

        <Card 
          imagen="/asset/img/imgrazer.jpg"
          titulo="Batería sin Límites (40 Horas)"
          descripcion="¿Cansado de cargar? Disfruta de una semana entera de uso con una sola carga..."
        />
      </section>

      <div className="cta-final">
        <Link to="/productos" className="boton-catalogo">
          VER PRODUCTOS
        </Link>
      </div>
    </main>
  );
}