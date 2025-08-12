import React, { useEffect, useState } from "react";
import ItemList from "./ItemList";
import Presentacion from "./HeaderPresentacion";
import { useParams } from "react-router-dom";
import { datab } from "../firebase/config";
import { collection, getDocs, query, where } from "firebase/firestore";
import Borrador from "./borrador";

const ItemListContainer = () => {
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(false);
  const { parametro } = useParams();

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);

        const productosRef = collection(datab, "Productos");
        const ref = parametro
          ? query(productosRef, where("categoria", "==", parametro))
          : productosRef;

        const snap = await getDocs(ref);
        if (!isMounted) return;

        const data = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setLista(data);
      } catch (err) {
        console.error("Error al cargar productos:", err);
        if (isMounted) setLista([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, [parametro]);

  return (
    <div>
      <div className="container-pres">
        <Presentacion />
      </div>

      <Borrador loading={loading} message="Cargando productos...">
        {lista.length > 0 ? (
          <ItemList lista={lista} />
        ) : (
          <p className="text-center my-4">No hay productos para mostrar.</p>
        )}
      </Borrador>
    </div>
  );
};

export default ItemListContainer;
