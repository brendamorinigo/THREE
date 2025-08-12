import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { datab } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";
import ItemDetail from "./ItemDetail";
import Borrador from "./borrador";

const ItemDetailContainer = () => {
  const { detalleId } = useParams();
  const [detailProduct, setDetailProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchDetail = async () => {
      try {
        setLoading(true);
        setError("");

        if (!detalleId) {
          throw new Error("ID de detalle no provisto.");
        }

        const ref = doc(datab, "Productos", detalleId);
        const snap = await getDoc(ref);

        if (!isMounted) return;

        if (snap.exists()) {
          setDetailProduct({ id: snap.id, ...snap.data() });
        } else {
          setDetailProduct(null);
          setError("El producto no existe o fue eliminado.");
        }
      } catch (err) {
        if (isMounted) {
          console.error("Error al cargar el detalle:", err);
          setError("Ocurrió un error al cargar el detalle.");
          setDetailProduct(null);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchDetail();
    return () => {
      isMounted = false;
    };
  }, [detalleId]);

  return (
    <Borrador loading={loading} message="Cargando detalle...">
      {error && <p className="text-center text-danger my-3">{error}</p>}

      {detailProduct ? (
        <ItemDetail
          name={detailProduct.name}
          price={detailProduct.price}
          categoria={detailProduct.categoria}
          id={detailProduct.id}
          stock={detailProduct.stock}
          img={detailProduct.img}
        />
      ) : (
        !error && <p className="text-center my-4">No se encontró el producto.</p>
      )}
    </Borrador>
  );
};

export default ItemDetailContainer;
