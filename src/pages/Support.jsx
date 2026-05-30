function Support() {

  return (

    <div className="container mt-4">

      <h2>Soporte Técnico</h2>

      <form>

        <textarea
          className="form-control"
          rows="5"
          placeholder="Describa el problema"
        />

        <button
          className="btn btn-success mt-3"
        >
          Enviar Solicitud
        </button>

      </form>

    </div>

  );
}

export default Support;