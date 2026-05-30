import { useState } from "react";

function Orders() {

  const productos = [
    {
      id: 1,
      nombre: "Arroz Diana",
      precio: 5000,
      stock: 120
    },
    {
      id: 2,
      nombre: "Aceite Premier",
      precio: 12000,
      stock: 50
    },
    {
      id: 3,
      nombre: "Azúcar Manuelita",
      precio: 4500,
      stock: 80
    },
    {
      id: 4,
      nombre: "Gaseosa Coca-Cola",
      precio: 3500,
      stock: 200
    }
  ];

  const [pedido, setPedido] = useState([]);

  const agregarPedido = (producto) => {
    setPedido([...pedido, producto]);
  };

  return (
    <div className="container mt-4">

      <h2 className="mb-4">Realizar Pedido</h2>

      <div className="row">

        {productos.map((producto) => (

          <div
            key={producto.id}
            className="col-md-3 mb-4"
          >

            <div className="card h-100 shadow">

              <img
                src="https://via.placeholder.com/250x180"
                className="card-img-top"
                alt={producto.nombre}
              />

              <div className="card-body">

                <h5>{producto.nombre}</h5>

                <p>
                  <strong>Precio:</strong>
                  ${producto.precio.toLocaleString()}
                </p>

                <p>
                  <strong>Stock:</strong>
                  {producto.stock}
                </p>

                <input
                  type="number"
                  min="1"
                  defaultValue="1"
                  className="form-control mb-3"
                />

                <button
                  className="btn btn-success w-100"
                  onClick={() => agregarPedido(producto)}
                >
                  Agregar al Pedido
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      <hr />

      <h3>Productos Seleccionados</h3>

      {pedido.length === 0 ? (
        <p>No hay productos agregados.</p>
      ) : (
        <ul className="list-group">

          {pedido.map((item, index) => (
            <li
              key={index}
              className="list-group-item"
            >
              {item.nombre} - $
              {item.precio.toLocaleString()}
            </li>
          ))}

        </ul>
      )}

    </div>
  );
}

export default Orders;