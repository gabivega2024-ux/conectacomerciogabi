// Importación del componente Link para la navegación entre páginas
import { Link } from "react-router-dom";

// Componente principal de la página de inicio
function Home() {

  return (

    <div className="container mt-5">

      {/* Sección principal de bienvenida */}
      <div className="hero">

        <h1>ConectaComercio</h1>

        <p className="lead">
          Plataforma digital que conecta tenderos y
          mayoristas para gestionar pedidos,
          promociones y productos de manera eficiente.
        </p>

        {/* Tarjetas de acceso rápido a los módulos */}
        <div className="row mt-5 g-4">

          {/* Módulo de Pedidos */}
          <div className="col-md-4">

            <div className="feature-card">

              <h3>📦 Pedidos</h3>

              <p>
                Realice, consulte y administre pedidos.
              </p>

              <Link
                to="/pedidos"
                className="btn btn-success"
              >
                Ingresar
              </Link>

            </div>

          </div>

          {/* Módulo de Catálogo */}
          <div className="col-md-4">

            <div className="feature-card">

              <h3>🏪 Catálogo</h3>

              <p>
                Consulte los productos disponibles.
              </p>

              <Link
                to="/catalogo"
                className="btn btn-success"
              >
                Ver Catálogo
              </Link>

            </div>

          </div>

          {/* Módulo de Promociones */}
          <div className="col-md-4">

            <div className="feature-card">

              <h3>🎯 Promociones</h3>

              <p>
                Acceda a ofertas y descuentos vigentes.
              </p>

              <Link
                to="/promociones"
                className="btn btn-success"
              >
                Ver Promociones
              </Link>

            </div>

          </div>

          {/* Módulo Dashboard */}
          <div className="col-md-4">

            <div className="feature-card">

              <h3>📊 Dashboard</h3>

              <p>
                Visualice estadísticas e indicadores.
              </p>

              <Link
                to="/dashboard"
                className="btn btn-primary"
              >
                Abrir Panel
              </Link>

            </div>

          </div>

          {/* Módulo Mensajes */}
          <div className="col-md-4">

            <div className="feature-card">

              <h3>💬 Mensajes</h3>

              <p>
                Comunicación directa con proveedores.
              </p>

              <Link
                to="/mensajes"
                className="btn btn-primary"
              >
                Ver Mensajes
              </Link>

            </div>

          </div>

          {/* Módulo Historial */}
          <div className="col-md-4">

            <div className="feature-card">

              <h3>📋 Historial</h3>

              <p>
                Consulte pedidos realizados anteriormente.
              </p>

              <Link
                to="/historial"
                className="btn btn-primary"
              >
                Ver Historial
              </Link>

            </div>

          </div>

          {/* Módulo Perfil */}
          <div className="col-md-6">

            <div className="feature-card">

              <h3>👤 Perfil</h3>

              <p>
                Administre la información de su cuenta.
              </p>

              <Link
                to="/perfil"
                className="btn btn-warning"
              >
                Mi Perfil
              </Link>

            </div>

          </div>

          {/* Módulo Soporte */}
          <div className="col-md-6">

            <div className="feature-card">

              <h3>🛠️ Soporte</h3>

              <p>
                Reporte incidentes o solicite ayuda.
              </p>

              <Link
                to="/soporte"
                className="btn btn-warning"
              >
                Solicitar Ayuda
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

// Exportación del componente Home
export default Home;