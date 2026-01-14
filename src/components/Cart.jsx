import React from "react";
import { useCart } from "../CartContext.jsx";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) {
    return <h4>El carrito está vacío</h4>;
  }

  return (
    <div className="nosotros-container">
      <h2>Mi Carrito</h2>
      <br />
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.nombre} x {item.quantity}
            <button onClick={() => removeFromCart(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
      <br />
      <p>
        <strong>Total: </strong> *consultar precio*
      </p>
      <br />
      <button onClick={clearCart}>Vaciar carrito</button>
      <br />
      <Link to="/checkout">
        <button>Finalizar compra</button>
      </Link>
    </div>
  );
};

export default Cart;
