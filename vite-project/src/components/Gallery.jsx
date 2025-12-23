import GridItem from './GridItem';
import '../styles/Productos.css';

const productosBase = [
  { id: 1, nombre: "Logitech 735", img: "/asset/img/Img735.jpg" },
  { id: 2, nombre: "Logitech G332", img: "/asset/img/ImgG332.jpg" },
  { id: 3, nombre: "Logitech G435", img: "/asset/img/imgG435.jpg" },
  { id: 4, nombre: "Razer BlackShark WhiteV2", img: "/asset/img/Razer-BlackShark-WhiteV2.jpg" },
  { id: 5, nombre: "Razer Kraken Pro V2 Green", img: "/asset/img/razer-kraken-pro-v2-green.jpg" },
  { id: 6, nombre: "Razer RZ04", img: "/asset/img/Razer-RZ04.jpg" },
  { id: 7, nombre: "Redragon Zeus H510", img: "/asset/img/RedragonZeusH510.jpg" },
  { id: 8, nombre: "Redragon Cronus H211", img: "/asset/img/RedragonCronusH211.jpg" },
  { id: 9, nombre: "Redragon H848", img: "/asset/img/ReddragonH848.jpg" }
];

const productosConPrecioFijo = productosBase.map(p => ({
  ...p,
  precio: Math.floor(Math.random() * (90000 - 20000 + 1)) + 20000
}));

export default function Gallery() {
  return (
    <main className="productos-page">
      <h1 className="productos-titulo">Nuestros Productos</h1>
      <div className="grid-conteiner">
        {productosConPrecioFijo.map(p => (
          <GridItem 
            key={p.id} 
            imagen={p.img} 
            nombre={p.nombre} 
            precio={p.precio} 
          />
        ))}
      </div>
    </main>
  );
}