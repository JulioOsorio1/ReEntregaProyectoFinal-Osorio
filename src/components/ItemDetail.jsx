import React, { useState } from "react";
import ItemCount from "./ItemCount";
import { useCart } from "../CartContext.jsx";

const ItemDetail = ({ item }) => {
  const [cantidad, setCantidad] = useState(1);
  const { addToCart } = useCart();

  if (!item) return <p>Cargando...</p>;

  const handleAddToCart = () => {
    addToCart(item, cantidad);
    console.log(`Agregaste ${cantidad} ${item.nombre}(s) al carrito`);
  };

  return (
    <div className="nosotros-container">
      <h2>{item.nombre}</h2>
      <img src={item.imagen} alt={item.nombre} style={{ width: "300px" }} />

      <p>
        <strong>Sexo:</strong> {item.sexo}
      </p>
      <p>
        <strong>Raza:</strong> {item.raza}
      </p>
      <p>
        <strong>Edad:</strong> {item.edad}
      </p>

      <ItemCount initial={1} onChange={setCantidad} />

      <button onClick={handleAddToCart}>Agregar al carrito</button>
    </div>
  );
};

export default ItemDetail;
