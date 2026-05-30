// Importaciones necesarias
import {
  Link
} from "react-router-dom";

// Barra de navegación principal
function Navbar() {

  // Función para cerrar sesión
  const cerrarSesion = () => {

    // Elimina la información almacenada
    localStorage.clear();

    // Redirecciona eliminando historial
    window.location.replace("/");

  };

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-success">

      <div className="container">

        {/* Logo */}
        <Link
          className="navbar-brand fw-bold"
          to="/inicio"
        >
          ConectaComercio
        </Link>

        {/* Menú */}
        <div className="navbar-nav">

          <Link
            className="nav-link"
            to="/inicio"
          >
            Inicio
          </Link>

          <Link
            className="nav-link"
            to="/dashboard"
          >
            Dashboard
          </Link>

          <Link
            className="nav-link"
            to="/catalogo"
          >
            Catálogo
          </Link>

          <Link
            className="nav-link"
            to="/pedidos"
          >
            Pedidos
          </Link>

          <Link
            className="nav-link"
            to="/promociones"
          >
            Promociones
          </Link>

          <Link
            className="nav-link"
            to="/historial"
          >
            Historial
          </Link>

          <Link
            className="nav-link"
            to="/mensajes"
          >
            Mensajes
          </Link>

          <Link
            className="nav-link"
            to="/perfil"
          >
            Perfil
          </Link>

          <Link
            className="nav-link"
            to="/soporte"
          >
            Soporte
          </Link>

          {/* Botón de cierre de sesión */}
          <button
            className="btn btn-outline-light ms-3"
            onClick={cerrarSesion}
          >
            Cerrar Sesión
          </button>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;