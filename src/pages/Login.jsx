// Importaciones necesarias
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Componente de inicio de sesión
function Login() {

  // Estados del formulario
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  // Hook de navegación
  const navigate = useNavigate();

  // Si existe sesión activa, redirige al inicio
  useEffect(() => {

    const sesion =
      localStorage.getItem("sesion");

    if (sesion) {

      navigate("/inicio", {
        replace: true
      });

    }

  }, []);

  // Función de validación
  const iniciarSesion = (e) => {

    e.preventDefault();

    const usuarios = [

      "admin@conectacomercio.com",

      "tendero@conectacomercio.com",

      "mayorista@conectacomercio.com"

    ];

    if (
      usuarios.includes(correo) &&
      password === "123456"
    ) {

      // Guarda sesión simulada
      localStorage.setItem(
        "sesion",
        "activa"
      );

      localStorage.setItem(
        "usuario",
        correo
      );

      alert(
        "Bienvenido a ConectaComercio"
      );

      navigate(
        "/inicio",
        {
          replace: true
        }
      );

      return;

    }

    alert(
      "Correo o contraseña incorrectos"
    );

  };

  return (

    <div className="container mt-5">

      <div
        className="card mx-auto shadow"
        style={{
          maxWidth: "500px"
        }}
      >

        <div className="card-body">

          <h3 className="text-center mb-4">
            Iniciar Sesión
          </h3>

          {/* Usuarios de prueba */}
          <div className="alert alert-info">

            <strong>
              Credenciales de prueba
            </strong>

            <hr />

            Administrador:
            admin@conectacomercio.com

            <br />

            Tendero:
            tendero@conectacomercio.com

            <br />

            Mayorista:
            mayorista@conectacomercio.com

            <br />

            Contraseña:
            123456

          </div>

          <form
            onSubmit={iniciarSesion}
          >

            <div className="mb-3">

              <label>
                Correo
              </label>

              <input
                type="email"
                className="form-control"
                value={correo}
                onChange={(e) =>
                  setCorreo(
                    e.target.value
                  )
                }
              />

            </div>

            <div className="mb-3">

              <label>
                Contraseña
              </label>

              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
              />

            </div>

            <button
              type="submit"
              className="btn btn-success w-100"
            >
              Ingresar
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default Login;