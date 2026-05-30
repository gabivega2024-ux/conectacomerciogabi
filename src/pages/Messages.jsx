// Componente encargado de mostrar los mensajes
// entre tenderos y mayoristas
function Messages() {

  // Lista simulada de conversaciones
  const mensajes = [

    {
      id: 1,
      empresa: "Mayorista ABC",
      mensaje: "Su pedido fue enviado correctamente.",
      fecha: "30/05/2026"
    },

    {
      id: 2,
      empresa: "Distribuciones Central",
      mensaje: "Tenemos nuevas promociones disponibles.",
      fecha: "29/05/2026"
    },

    {
      id: 3,
      empresa: "Comercializadora Bogotá",
      mensaje: "Su solicitud fue aprobada.",
      fecha: "28/05/2026"
    }

  ];

  return (

    <div className="container mt-4">

      {/* Título principal */}
      <h2 className="mb-4">
        Mensajes
      </h2>

      <div className="row">

        {/* Recorrido de la lista de mensajes */}
        {mensajes.map((mensaje) => (

          <div
            key={mensaje.id}
            className="col-lg-4 col-md-6 mb-4"
          >

            <div className="card shadow h-100">

              <div className="card-body text-center">

                {/* Icono del mensaje */}
                <div className="display-4 mb-3">
                  💬
                </div>

                {/* Nombre de la empresa */}
                <h5>
                  {mensaje.empresa}
                </h5>

                {/* Contenido del mensaje */}
                <p>
                  {mensaje.mensaje}
                </p>

                {/* Fecha del mensaje */}
                <small className="text-muted">
                  {mensaje.fecha}
                </small>

                <hr />

                {/* Botón de acción */}
                <button className="btn btn-success">
                  Responder
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

// Exportación del componente
export default Messages;