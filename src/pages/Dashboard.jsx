// Importación del componente reutilizable DashboardCard
import DashboardCard from "../components/DashboardCard";

// Componente encargado de mostrar el panel principal
// con indicadores y actividad reciente del sistema
function Dashboard() {

  return (

    <div className="container mt-4">

      {/* Título principal del panel */}
      <h2>
        Panel Administrativo
      </h2>

      {/* Sección de indicadores principales */}
      <div className="row g-4">

        {/* Tarjeta de pedidos */}
        <div className="col-md-3">

          <DashboardCard
            titulo="Pedidos"
            valor="52"
          />

        </div>

        {/* Tarjeta de productos */}
        <div className="col-md-3">

          <DashboardCard
            titulo="Productos"
            valor="150"
          />

        </div>

        {/* Tarjeta de promociones */}
        <div className="col-md-3">

          <DashboardCard
            titulo="Promociones"
            valor="8"
          />

        </div>

        {/* Tarjeta de mensajes */}
        <div className="col-md-3">

          <DashboardCard
            titulo="Mensajes"
            valor="12"
          />

        </div>

      </div>

      {/* Panel de actividad reciente */}
      <div className="card mt-4">

        <div className="card-body">

          <h4>
            Actividad Reciente
          </h4>

          {/* Lista de eventos recientes */}
          <ul>

            <li>
              Pedido #102 enviado correctamente.
            </li>

            <li>
              Nuevo producto agregado al catálogo.
            </li>

            <li>
              Promoción publicada para tenderos.
            </li>

            <li>
              Mensaje recibido de un proveedor.
            </li>

          </ul>

        </div>

      </div>

    </div>

  );

}

// Exportación del componente para ser utilizado en las rutas
export default Dashboard;