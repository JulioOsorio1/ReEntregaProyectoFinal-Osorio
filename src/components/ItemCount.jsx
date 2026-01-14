import React, { useState } from "react";
import "../styles/itemcount.css";

const ItemCount = ({ initial = 1, max, onChange }) => {
  const [count, setCount] = useState(initial);

  const increment = () => {
    if (!max || count < max) {
      setCount(count + 1);
      onChange?.(count + 1);
    }
  };

  const decrement = () => {
    if (count > initial) {
      setCount(count - 1);
      onChange?.(count - 1);
    }
  };

  return (
    <div className="item-count">
      <div className="counter">
        <button onClick={decrement}>-</button>
        <span>{count}</span>
        <button onClick={increment}>+</button>
      </div>
    </div>
  );
};

export default ItemCount;
