import React from "react";
import PropTypes from "prop-types";

function Borrador({ loading = false, message = "Cargando...", children }) {
  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center py-4">
        {}
        <div className="spinner-border me-2" role="status" aria-hidden="true" />
        <span className="fw-semibold">{message}</span>
      </div>
    );
  }

  // Si no hay children dejo un contenido de respaldo
  return <>{children ?? <p>Aquí va el contenido cuando loading es false.</p>}</>;
}

Borrador.propTypes = {
  loading: PropTypes.bool,
  message: PropTypes.string,
  children: PropTypes.node,
};

export default React.memo(Borrador);

p = Path("/mnt/data/tienda3d/tienda-3d-three-morinigo-react-main/src/components/borrador.js")
p.write_text(code, encoding="utf-8")
print("File written:", p.exists(), str(p))
