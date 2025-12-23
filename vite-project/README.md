GamerShop - Vip Gamer

¡Bienvenido! Este es mi proyecto de tienda online desarrollado con **React**. La idea principal fue crear una experiencia de compra fluida, con una estética gamer moderna y componentes reutilizables.

## 🛠️ Tecnologías utilizadas
* **React.js** (Hooks, Router, Props)
* **JavaScript (ES6+)**
* **CSS3** (Diseño responsivo y personalizado)
* **Bootstrap** (Para el Carousel y estructura rápida)

## 📖 Estructura del Proyecto

El sitio está dividido en 4 secciones principales bien definidas:

1. Home

Carousel Animado: Metí un carrusel de imágenes que van pasando solas y con boton de "NEXT"(usando Bootstrap) para mostrar lo mejor de la tienda apenas entrás.

Personalización con Props: El saludo y la descripción no están fijos; los paso por "props", lo que hace que el componente sea súper flexible.

Call to Action (CTA): Agregué un botón bien llamativo que te lleva directo a las ofertas. Si el usuario entra, lo primero que hace es ver qué hay de barato para comprar.

Estilo: Usé una combinación de sombras y bordes redondeados para que se vea moderno y profesional.


2. Cards (Catálogo de Productos)

Reutilización total: El componente recibe la imagen, el título y la descripción por separado. Así, puedo mostrar 10 o 100 productos distintos usando el mismo código

Validación de Datos: Usé PropTypes para asegurarme de que cada tarjeta reciba la información correcta (texto e imagen) y no rompa la página si falta algo.

Diseño Limpio: Cada producto se presenta con su imagen destacada y su info organizada para que sea fácil de leer de un vistazo.

3. Galería de Productos

Manejo de Datos: Armé una base de datos de productos (un array de objetos) y usé el método .map() para que React dibuje cada ítem automáticamente. Si el día de mañana agrego 50 productos más al array, la página se actualiza sola.

Lógica de Precios: Le metí una función para generar precios aleatorios (entre $20.000 y $90.000). Esto simula un catálogo dinámico y hace que la tienda se vea "viva" cada vez que se carga.

Grid System: Usé un contenedor tipo "Grid" para que las imágenes y los nombres queden bien alineaditos y prolijos, manteniendo una estética gamer organizada.

Componentes Anidados: La galería usa un componente hijo llamado GridItem, separando la estructura del catálogo de la visual de cada producto individual.

4. Formulario de Compra

Navegación con Estado: Usé useLocation para recibir los datos del producto que el usuario eligió en la galería. Si hacés click en un teclado, el formulario ya sabe qué teclado es y cuánto cuesta.

Mensaje Automático: El campo de "Detalle del Pedido" se completa solo. Le ahorramos tiempo al cliente escribiendo por él: "¡Hola! Quiero comprar el [Producto] ($[Precio])".

Manejo de Estado (useState): Toda la información que escribe el usuario se va guardando en tiempo real para que al darle a "Confirmar", los datos estén listos para ser procesados.

Flujo del Usuario: Una vez que el usuario confirma, le sale una alerta de éxito y lo redirigimos automáticamente al Home con useNavigate. Todo fluido y sin errores.

5. Próximos pasos (Mejoras a futuro)

Algunas de las cosas que tengo planeado sumar son:

- **Backend Real:** Integrar una API propia
- **Base de Datos:** Migrar el catálogo de productos de un archivo local a una base de datos (MongoDB o PostgreSQL).
- **Sistema de Pagos:** Implementar una pasarela de pagos real (como Mercado Pago).
- **Panel de Admin:** Crear una sección protegida para cargar nuevos productos o editar precios sin tocar el código.
- **Más Variedad:** Ampliar el catálogo con más categorías y marcas.