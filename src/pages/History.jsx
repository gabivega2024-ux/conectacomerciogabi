// Componente encargado de mostrar el historial
// de pedidos realizados por el usuario
function History() {

  // Lista simulada de pedidos realizados
  const pedidos = [

    {
      id: 1001,
      fecha: "20/05/2026",
      estado: "Entregado",
      total: "$250.000"
    },

    {
      id: 1002,
      fecha: "23/05/2026",
      estado: "Enviado",
      total: "$180.000"
    },

    {
      id: 1003,
      fecha: "28/05/2026",
      estado: "Preparación",
      total: "$95.000"
    },

    {
      id: 1004,
      fecha: "29/05/2026",
      estado: "Entregado",
      total: "$320.000"
    }

  ];

  return (

    <div className="container mt-4">

      {/* Título principal */}
      <h2 className="mb-4">
        Historial de Pedidos
      </h2>

      {/* Tarjeta contenedora */}
      <div className="card shadow">

        <div className="card-body">

          {/* Tabla de pedidos */}
          <table className="table table-hover align-middle">

            <thead className="table-success">

              <tr>

                <th>Pedido</th>

                <th>Fecha</th>

                <th>Estado</th>

                <th>Total</th>

                <th>Detalle</th>

              </tr>

            </thead>

            <tbody>

              {/* Recorrido de la lista de pedidos */}
              {pedidos.map((pedido) => (

                <tr key={pedido.id}>

                  {/* Número de pedido */}
                  <td>
                    #{pedido.id}
                  </td>

                  {/* Fecha del pedido */}
                  <td>
                    {pedido.fecha}
                  </td>

                  {/* Estado actual */}
                  <td>

                    <span
                      className={
                        pedido.estado === "Entregado"
                          ? "badge bg-success"
                          : pedido.estado === "Enviado"
                          ? "badge bg-primary"
                          : "badge bg-warning text-dark"
                      }
                    >

                      {pedido.estado}

                    </span>

                  </td>

                  {/* Valor total */}
                  <td>
                    {pedido.total}
                  </td>

                  {/* Acción */}
                  <td>

                    <button
                      className="btn btn-outline-success btn-sm"
                    >
                      Ver Detalle
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Resumen de pedidos */}
      <div className="row mt-4">

        <div className="col-md-4">

          <div className="card text-center shadow">

            <div className="card-body">

              <h5>Total Pedidos</h5>

              <h2>4</h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card text-center shadow">

            <div className="card-body">

              <h5>Entregados</h5>

              <h2>2</h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card text-center shadow">

            <div className="card-body">

              <h5>Total Comprado</h5>

              <h2>$845.000</h2>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

// Exportación del componente
export default History;