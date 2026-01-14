import React from "react";
import { useCart } from "./src/CartContext.jsx";

const Checkout = () => {
  const { cart, totalItems, totalPrice } = useCart();

  if (cart.length === 0) {
    return <p>Tu carrito está vacío</p>;
  }

  return (
    <div className="nosotros-container">
      <h2>Carrito de compras</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.nombre} - Cantidad: {item.quantity}
          </li>
        ))}
      </ul>

      <p>Total de animales: {totalItems()}</p>
      <p>Total a pagar: xxx €</p>
    </div>
  );
};

export default Checkout;
