// Importación del componente ProductCard
import ProductCard from "../components/ProductCard";

function Catalog() {

  // Productos disponibles en la plataforma
  const productos = [

    {
      id: 1,
      nombre: "Arroz Diana",
      precio: 5000,
      stock: 120,
      icono: "arroz"
    },

    {
      id: 2,
      nombre: "Aceite Premier",
      precio: 12000,
      stock: 50,
      icono: "aceite"
    },

    {
      id: 3,
      nombre: "Azúcar Manuelita",
      precio: 4500,
      stock: 80,
      icono: "azucar"
    },

    {
      id: 4,
      nombre: "Leche Alquería",
      precio: 3800,
      stock: 100,
      icono: "leche"
    },

    {
      id: 5,
      nombre: "Café Sello Rojo",
      precio: 14500,
      stock: 60,
      icono: "cafe"
    },

    {
      id: 6,
      nombre: "Galletas Festival",
      precio: 2500,
      stock: 200,
      icono: "galletas"
    },

    {
      id: 7,
      nombre: "Atún Van Camps",
      precio: 6500,
      stock: 75,
      icono: "atun"
    }

  ];

  return (

    <div className="container mt-4">

      {/* Encabezado */}
      <h2 className="mb-4">
        Catálogo de Productos
      </h2>

      <div className="row">

        {/* Generación dinámica de tarjetas */}
        {productos.map((producto) => (

          <div
            key={producto.id}
            className="col-lg-4 col-md-6 mb-4"
          >

            <ProductCard
              nombre={producto.nombre}
              precio={producto.precio}
              stock={producto.stock}
              icono={producto.icono}
            />

          </div>

        ))}

      </div>

    </div>

  );
}

export default Catalog;