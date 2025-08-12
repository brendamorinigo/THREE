
import React from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";

function Error({
  title = "Página no encontrada",
  message = "No pudimos encontrar la dirección que solicitaste.",
}) {
  const navigate = useNavigate();
  const handleBack = () => navigate(-1);

  return (
    <main
      className="container d-flex flex-column align-items-center text-center my-5"
      aria-labelledby="error-title"
    >
      <h1 id="error-title" className="mb-3">
        {title}
      </h1>
      <p className="mb-4">{message}</p>

      <div className="d-flex gap-2">
        <button type="button" className="btn btn-secondary" onClick={handleBack}>
          Volver atrás
        </button>

        <Link to="/" className="btn btn-primary">
          Ir al inicio
        </Link>
      </div>
    </main>
  );
}

Error.propTypes = {
  title: PropTypes.string,
  message: PropTypes.string,
};

export default React.memo(Error);
