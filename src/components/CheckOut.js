// src/components/CheckOut.js
import React, { useContext, useMemo, useState } from "react";
import { CartContext } from "../context/CartContext";
import {
  collection,
  addDoc,
  doc,
  runTransaction,
  serverTimestamp,
  setDoc, // <-- upsert Clientes
} from "firebase/firestore";
import { datab } from "../firebase/config";
import { Link, Navigate } from "react-router-dom";

export default function CheckOut() {
  const { cart, total, clearCart } = useContext(CartContext);

  // estado del form (controlado)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orderNumber, setOrderNumber] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const totalAmount = useMemo(() => Number(total?.() ?? 0), [total]);

  /* FUNCIONES DE VALUE */
  function enteredName(e) {
    setName(e.target.value);
  }
  function enteredPhone(e) {
    setPhone(e.target.value);
  }
  function enteredEmail(e) {
    setEmail(e.target.value);
  }

  /* SUBMIT */
  async function submitForm(e) {
    e.preventDefault();
    setError("");

    // validaciones mínimas
    if (!email.trim() || !name.trim() || !phone.trim()) {
      setError("Completá todos los campos.");
      return;
    }
    if (!cart || cart.length === 0) {
      setError("El carrito está vacío.");
      return;
    }

    try {
      setSubmitting(true);

      // 1) Actualizar stock de TODOS los productos en una transacción (seguro)
      await runTransaction(datab, async (tx) => {
        for (const element of cart) {
          const ref = doc(datab, "Productos", String(element.id));
          const snap = await tx.get(ref);
          if (!snap.exists()) {
            throw new Error(`El producto ${element.name ?? element.id} no existe.`);
          }
          const currentStock = Number(snap.data().stock ?? 0);
          const qty = Number(element.cantidad ?? 0);
          if (qty <= 0) throw new Error(`Cantidad inválida para ${element.name ?? element.id}.`);
          const newStock = currentStock - qty;
          if (newStock < 0) {
            throw new Error(
              `Stock insuficiente para ${element.name ?? element.id} (disp: ${currentStock}, pedido: ${qty}).`
            );
          }
          tx.update(ref, { stock: newStock });
        }
      });

      // 2) Crear el pedido
      const pedido = {
        items: cart.map(({ id, name, price, cantidad, categoria }) => ({
          id,
          name,
          price: Number(price) || 0,
          cantidad: Number(cantidad) || 0,
          categoria: categoria ?? "",
        })),
        total: totalAmount,
        cliente: {
          nombre: name.trim(),
          correo: email.trim(),
          telefono: phone.trim(),
        },
        createdAt: serverTimestamp(),
        status: "pending",
      };

      const pedidosRef = collection(datab, "Pedidos");
      const docRef = await addDoc(pedidosRef, pedido);

      // 3) Upsert en Clientes (id = email normalizado)
      const emailKey = email.trim().toLowerCase();
      await setDoc(
        doc(datab, "Clientes", emailKey),
        {
          email: emailKey,
          nombre: name.trim(),
          telefono: phone.trim(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setOrderNumber(docRef.id);
      clearCart?.();
    } catch (err) {
      console.error(err);
      setError(err.message || "Ocurrió un error al procesar el pedido.");
    } finally {
      setSubmitting(false);
    }
  }

  /* Redirigir si carrito vacio */
  if (!cart || cart.length === 0) {
    return <Navigate to="/" replace />;
  }

  /* Comprobante imprimible cuando hay número de orden */
  if (orderNumber) {
    return (
      <div className="container-order">
        <h2>¡Pedido realizado con éxito!</h2>
        <p><strong>Orden:</strong> {orderNumber}</p>
        <p><strong>Total:</strong> ${totalAmount}</p>
        <button
          className="btn btn-outline-secondary"
          onClick={() => window.print()}
        >
          Imprimir comprobante
        </button>
        <div className="btn-return-cart">
          <Link to="/" className="btn btn-primary">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="check-out">
      <h2 className="h3-check">Finalizar compra</h2>

      {error && (
        <div className="alert alert-danger text-center" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={submitForm} noValidate>
        <div className="form-group">
          <label htmlFor="enteredEmail">Email</label>
          <input
            required
            value={email}
            type="email"
            className="form-control"
            id="enteredEmail"
            placeholder="Ingrese su Email..."
            onChange={enteredEmail}
            autoComplete="email"
          />
          <small className="form-text text-muted">
            Nunca compartiremos tu correo con nadie.
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="enteredName">Nombre y Apellido</label>
          <input
            required
            value={name}
            type="text"
            className="form-control"
            id="enteredName"
            placeholder="Ingrese su nombre y apellido..."
            onChange={enteredName}
            autoComplete="name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="enteredPhone">Teléfono</label>
          <input
            required
            value={phone}
            type="tel"
            className="form-control"
            id="enteredPhone"
            placeholder="Ingrese su número de teléfono..."
            onChange={enteredPhone}
            autoComplete="tel"
          />
        </div>

        <div className="container-btn">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Procesando..." : "Enviar"}
          </button>
        </div>
      </form>
    </div>
  );
}
