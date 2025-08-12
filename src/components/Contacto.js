
import React, { useState, useMemo } from "react";

function Contacto() {
  const [values, setValues] = useState({
    email: "",
    nombre: "",
    mensaje: "",
  });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); 

  const errors = useMemo(() => {
    const e = {};
    if (!values.email.trim()) e.email = "El correo es requerido.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Ingresá un correo válido.";

    if (!values.nombre.trim()) e.nombre = "El nombre es requerido.";
    else if (values.nombre.trim().length < 2)
      e.nombre = "El nombre es muy corto.";

    if (!values.mensaje.trim()) e.mensaje = "El comentario es requerido.";
    else if (values.mensaje.trim().length < 10)
      e.mensaje = "Mínimo 10 caracteres.";
    return e;
  }, [values]);

  const isInvalid = (field) => touched[field] && errors[field];

  const handleChange = (e) => {
    const { id, value } = e.target;
    setValues((v) => ({ ...v, [id]: value }));
  };

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.id]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, nombre: true, mensaje: true });

    if (Object.keys(errors).length === 0) {
      console.log("Contacto enviado:", values);
      setStatus("success");
      setValues({ email: "", nombre: "", mensaje: "" });
      setTouched({});

    }
  };

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contacto-title"
      role="form"
    >
      <h3 id="contacto-title" className="text-center mb-3">
        Contacto
      </h3>

      {status === "success" && (
        <div className="alert alert-success text-center" role="alert">
          ¡Gracias! Recibimos tu mensaje y te contactamos a la brevedad.
        </div>
      )}

      <div className="mb-3">
        <div className="container-input">
          <label htmlFor="email" className="form-label">
            Ingrese su correo
          </label>
          <input
            id="email"
            type="email"
            className={`form-control ${isInvalid("email") ? "is-invalid" : ""}`}
            placeholder="nombre@dominio.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={!!isInvalid("email")}
            aria-describedby={isInvalid("email") ? "email-error" : undefined}
            autoComplete="email"
          />
          {isInvalid("email") && (
            <div id="email-error" className="invalid-feedback">
              {errors.email}
            </div>
          )}
        </div>

        <div className="container-input">
          <label htmlFor="nombre" className="form-label">
            Ingrese su nombre
          </label>
          <input
            id="nombre"
            type="text"
            className={`form-control ${isInvalid("nombre") ? "is-invalid" : ""}`}
            placeholder="Tu nombre"
            value={values.nombre}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={!!isInvalid("nombre")}
            aria-describedby={isInvalid("nombre") ? "nombre-error" : undefined}
            autoComplete="name"
          />
          {isInvalid("nombre") && (
            <div id="nombre-error" className="invalid-feedback">
              {errors.nombre}
            </div>
          )}
        </div>

        <div className="container-input">
          <label htmlFor="mensaje" className="form-label">
            Dejanos tu comentario
          </label>
          <textarea
            id="mensaje"
            rows="3"
            className={`form-control ${isInvalid("mensaje") ? "is-invalid" : ""}`}
            placeholder="Contanos qué necesitás…"
            value={values.mensaje}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={!!isInvalid("mensaje")}
            aria-describedby={isInvalid("mensaje") ? "mensaje-error" : undefined}
          />
          {isInvalid("mensaje") && (
            <div id="mensaje-error" className="invalid-feedback">
              {errors.mensaje}
            </div>
          )}
        </div>
      </div>

      <div className="container-btn">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={Object.keys(errors).length > 0}
        >
          Enviar
        </button>
      </div>
    </form>
  );
}

export default React.memo(Contacto);
