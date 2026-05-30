// Importación de iconos
import {
  FaShoppingBasket,
  FaWineBottle,
  FaCoffee,
  FaCookieBite,
  FaFish,
  FaGlassWhiskey
} from "react-icons/fa";

function ProductCard({
  nombre,
  precio,
  stock,
  icono
}) {

  const iconos = {
    arroz: <FaShoppingBasket size={80} />,
    aceite: <FaWineBottle size={80} />,
    azucar: <FaShoppingBasket size={80} />,
    leche: <FaGlassWhiskey size={80} />,
    cafe: <FaCoffee size={80} />,
    galletas: <FaCookieBite size={80} />,
    atun: <FaFish size={80} />
  };

  return (
    <div className="card shadow h-100">

      <div className="text-center mt-4 text-success">
        {iconos[icono]}
      </div>

      <div className="card-body text-center">

        <h5>{nombre}</h5>

        <p>
          <strong>Precio:</strong>
          ${precio.toLocaleString()}
        </p>

        <p>
          <strong>Stock:</strong>
          {stock}
        </p>

        <button className="btn btn-success w-100">
          Ver Producto
        </button>

      </div>

    </div>
  );
}

export default ProductCard;