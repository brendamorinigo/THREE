// src/components/ItemCount.js
import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";
import { Button } from "react-bootstrap";

function ItemCount({ stock, addTocart, addToCart }) {
  const hasStock = Number(stock) > 0;
  const [cantidad, setCantidad] = useState(hasStock ? 1 : 0);

  const max = useMemo(() => Math.max(0, Number(stock) || 0), [stock]);
  const onConfirm = addTocart || addToCart || (() => {});

  const sumar = () => {
    setCantidad((prev) => {
      const next = prev + 1;
      return next > max ? prev : next;
    });
  };

  const restar = () => {
    setCantidad((prev) => {
      const next = prev - 1;
      return next < (hasStock ? 1 : 0) ? prev : next;
    });
  };

  const handleAdd = () => {
    if (!hasStock || cantidad <= 0) return;
    onConfirm(cantidad);
  };

  if (!hasStock) {
    return <h3 className="text-center my-3">Sin stock</h3>;
  }

  return (
    <div className="d-flex flex-column align-items-center gap-2 px-3 pb-3">
      <div className="d-flex align-items-center gap-2">
        <Button
          variant="outline-secondary"
          className="btn-contador"
          onClick={restar}
          disabled={cantidad <= 1}
          aria-label="Disminuir cantidad"
        >
          −
        </Button>

        <span className="px-3" aria-live="polite" aria-atomic="true">
          {cantidad}
        </span>

        <Button
          variant="outline-secondary"
          className="btn-contador"
          onClick={sumar}
          disabled={cantidad >= max}
          aria-label="Aumentar cantidad"
        >
          +
        </Button>
      </div>

      <small className="text-muted">Máximo disponible: {max}</small>

      <Button
        onClick={handleAdd}
        variant="primary"
        className="w-100"
        disabled={!hasStock || cantidad <= 0}
      >
        Agregar al carrito
      </Button>
    </div>
  );
}

ItemCount.propTypes = {
  stock: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  addTocart: PropTypes.func, // nombre original
  addToCart: PropTypes.func, // alias opcional
};

export default React.memo(ItemCount);
