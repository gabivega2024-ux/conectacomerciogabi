// Importación de Navigate para redireccionar
import { Navigate } from "react-router-dom";

// Componente encargado de proteger rutas privadas
function ProtectedRoute({ children }) {

  // Verifica si existe una sesión activa
  const sesion = localStorage.getItem("sesion");

  // Si no existe sesión, regresa al Login
  if (!sesion) {

    return (
      <Navigate
        to="/"
        replace
      />
    );

  }

  // Si existe sesión, permite acceder
  return children;
}

// Exportación del componente
export default ProtectedRoute;