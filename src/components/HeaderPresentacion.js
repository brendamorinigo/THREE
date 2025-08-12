import React from "react";
import PropTypes from "prop-types";

function HeaderPresentacion({
  title = "Bienvenido a THREE",
  intro = "Nuestro equipo técnico te puede guiar con modificaciones de diseño, materiales y configuración que maximizan las probabilidades de éxito de la pieza final. Estamos a disposición: contanos tu proyecto y lo que necesitás realizar.",
  children,
}) {
  return (
    <header
      className="container-header"
      role="region"
      aria-labelledby="hero-title"
    >
      <div className="contenedor-presentacion contendor-presentacion">
        <h1 id="hero-title" className="container-text display-6 text-center mb-2">
          {title}
        </h1>
        <p className="container-text lead text-center mb-0">
          {intro}
        </p>
        {children}
      </div>

      <div className="separador" aria-hidden="true">
        <p className="m-0"></p>
      </div>
    </header>
  );
}

HeaderPresentacion.propTypes = {
  title: PropTypes.string,
  intro: PropTypes.string,
  children: PropTypes.node,
};

export default React.memo(HeaderPresentacion);
