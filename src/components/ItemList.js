import React from "react";
import PropTypes from "prop-types";
import Item from "./Item";

function ItemList({ lista = [] }) {
  if (!Array.isArray(lista) || lista.length === 0) {
    return <p className="text-center my-4">No hay productos para mostrar.</p>;
  }

  return (
    <div className="containerCard">
      {lista.map((product) => (
        <Item product={product} key={product.id} />
      ))}
    </div>
  );
}

ItemList.propTypes = {
  lista: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    })
  ),
};

export default React.memo(ItemList);