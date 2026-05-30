// Componente encargado de mostrar las promociones vigentes
function Promotions() {

  // Lista de promociones disponibles
  const promociones = [

    {
      id: 1,
      titulo: "Descuento en Arroz",
      descripcion: "Obtenga un 10% de descuento en todas las referencias de arroz.",
      vigencia: "30/06/2026"
    },

    {
      id: 2,
      titulo: "Oferta en Aceite",
      descripcion: "Lleve 2 unidades y pague solo 1.",
      vigencia: "15/07/2026"
    },

    {
      id: 3,
      titulo: "Nuevos Tenderos",
      descripcion: "15% de descuento en la primera compra realizada.",
      vigencia: "31/12/2026"
    },

    {
      id: 4,
      titulo: "Combo Familiar",
      descripcion: "Descuento especial en productos de la canasta básica.",
      vigencia: "20/08/2026"
    },

    {
      id: 5,
      titulo: "Promoción Café",
      descripcion: "20% de descuento en Café Sello Rojo.",
      vigencia: "10/07/2026"
    },

    {
      id: 6,
      titulo: "Semana del Tendero",
      descripcion: "Envío gratis en pedidos superiores a $100.000.",
      vigencia: "25/07/2026"
    }

  ];

  return (

    <div className="container mt-4">

      {/* Título principal */}
      <h2 className="mb-4">
        Promociones Vigentes
      </h2>

      <div className="row">

        {/* Recorre todas las promociones */}
        {promociones.map((promocion) => (

          <div
            key={promocion.id}
            className="col-lg-4 col-md-6 mb-4"
          >

            <div className="card shadow h-100">

              <div className="card-body text-center">

                {/* Icono de promoción */}
                <div className="display-3 mb-3">
                  🎯
                </div>

                {/* Nombre de la promoción */}
                <h5>
                  {promocion.titulo}
                </h5>

                {/* Descripción */}
                <p>
                  {promocion.descripcion}
                </p>

                {/* Fecha de vigencia */}
                <p>
                  <strong>Válida hasta:</strong>
                  <br />
                  {promocion.vigencia}
                </p>

                {/* Botón de acción */}
                <button className="btn btn-success">
                  Ver Detalle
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
export default Promotions;