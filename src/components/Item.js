import React, { useMemo } from "react";
import PropTypes from "prop-types";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function Item({ product }) {
  const { id, name, price, img } = product || {};

  const precioFormateado = useMemo(() => {
    const n = Number(price) || 0;
    try {
      return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
      }).format(n);
    } catch {
      return `$ ${n}`;
    }
  }, [price]);

  const imagen = img || "/placeholder.png"; 

  return (
    <div>
      <Card style={{ width: "18rem" }} className="contenedor-card">
        <Card.Img
          variant="top"
          src={imagen}
          alt={name || "Producto"}
          loading="lazy"
        />
        <Card.Body>
          <Card.Title className="mb-2">{name}</Card.Title>
          <Card.Text className="mb-3">Precio: {precioFormateado}</Card.Text>
          <Link to={`/detail/${id}`} aria-label={`Ver más sobre ${name}`}>
            <Button variant="primary" className="btn-ver w-100">
              Ver más
            </Button>
          </Link>
        </Card.Body>
      </Card>
    </div>
  );
}

Item.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    img: PropTypes.string,
  }).isRequired,
};

export default React.memo(Item);
