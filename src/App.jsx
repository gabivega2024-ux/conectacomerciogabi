// Importaciones de React Router
import {
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

// Componentes
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Páginas
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Catalog from "./pages/Catalog";
import Orders from "./pages/Orders";
import Promotions from "./pages/Promotions";
import Support from "./pages/Support";
import Profile from "./pages/Profile";
import Messages from "./pages/Messages";
import History from "./pages/History";

// Componente principal
function App() {

  // Obtiene la ruta actual
  const location = useLocation();

  return (

    <>

      {/* Navbar oculto en Login */}
      {location.pathname !== "/" &&
        <Navbar />
      }

      {/* Configuración de rutas */}
      <Routes>

        {/* Página inicial */}
        <Route
          path="/"
          element={<Login />}
        />

        {/* Registro */}
        <Route
          path="/registro"
          element={<Register />}
        />

        {/* Inicio */}
        <Route
          path="/inicio"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Catálogo */}
        <Route
          path="/catalogo"
          element={
            <ProtectedRoute>
              <Catalog />
            </ProtectedRoute>
          }
        />

        {/* Pedidos */}
        <Route
          path="/pedidos"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* Promociones */}
        <Route
          path="/promociones"
          element={
            <ProtectedRoute>
              <Promotions />
            </ProtectedRoute>
          }
        />

        {/* Historial */}
        <Route
          path="/historial"
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          }
        />

        {/* Mensajes */}
        <Route
          path="/mensajes"
          element={
            <ProtectedRoute>
              <Messages />
            </ProtectedRoute>
          }
        />

        {/* Perfil */}
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Soporte */}
        <Route
          path="/soporte"
          element={
            <ProtectedRoute>
              <Support />
            </ProtectedRoute>
          }
        />

        {/* Ruta no encontrada */}
        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

      {/* Footer oculto en Login */}
      {location.pathname !== "/" &&
        <Footer />
      }

    </>

  );

}

export default App;