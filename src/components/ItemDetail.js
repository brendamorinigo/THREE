import React, { useContext, useMemo } from "react";
import PropTypes from "prop-types";
import { Card, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import ItemCount from "./ItemCount";
import { CartContext } from "../context/CartContext";

function ItemDetail({ name, price, stock, id, categoria, detail, img }) {
  const { addItem, itemInCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleNavigate = () => navigate(-1);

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

  const isInCart = typeof itemInCart === "function" ? itemInCart(id) : false;
  const hasStock = Number(stock) > 0;

  const addCart = (cantidad) => {
    const cant = Number(cantidad);
    if (!hasStock || !Number.isFinite(cant) || cant <= 0 || cant > Number(stock)) {
      return;
    }
    if (typeof addItem === "function") {
      const itemAdd = { id, name, price: Number(price) || 0, stock: Number(stock) || 0, cantidad: cant, categoria };
      addItem(itemAdd);
    }
  };

  return (
    <div className="card">
      <div className="titulo-producto">
        <h2 className="h4 mb-3">{name}</h2>
      </div>

      <Card style={{ width: "18rem" }} className="contenedor-card">
        <Card.Img variant="top" src={img} alt={name || "Producto"} />
        <Card.Body>
          <Card.Title className="mb-2">{name}</Card.Title>
          <div className="mb-2">
            <span className="text-muted me-1">Precio:</span>
            <strong>{precioFormateado}</strong>
          </div>
          {categoria && (
            <div className="mb-2">
              <small className="text-muted">Categoría: {categoria}</small>
            </div>
          )}
          {detail && <Card.Text className="mt-2">{detail}</Card.Text>}
        </Card.Body>

        {!hasStock ? (
          <div className="px-3 pb-3">
            <Button variant="secondary" className="w-100" disabled>
              Sin stock
            </Button>
          </div>
        ) : isInCart ? (
          <div className="px-3 pb-3">
            <Link to="/cart">
              <Button variant="primary" className="btn-contador w-100">
                Finalizar compra
              </Button>
            </Link>
          </div>
        ) : (
          <ItemCount stock={Number(stock)} addTocart={addCart} />
        
        )}
      </Card>

      <Button variant="primary" className="btn-return mt-3" onClick={handleNavigate}>
        Ir a página anterior
      </Button>
    </div>
  );
}

ItemDetail.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  name: PropTypes.string,
  price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  stock: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  categoria: PropTypes.string,
  detail: PropTypes.string,
  img: PropTypes.string,
};

ItemDetail.defaultProps = {
  name: "",
  price: 0,
  stock: 0,
  categoria: "",
  detail: "",
  img: "",
};

export default React.memo(ItemDetail);
