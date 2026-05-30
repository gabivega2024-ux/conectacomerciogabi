function Register() {
  return (
    <div className="container mt-5">

      <div className="card mx-auto shadow login-card">

        <div className="card-body">

          <h2>Registro</h2>

          <form>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Nombre"
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Correo"
            />

            <select className="form-select mb-3">
              <option>Tendero</option>
              <option>Mayorista</option>
            </select>

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Contraseña"
            />

            <button className="btn btn-success">
              Registrarse
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Register;