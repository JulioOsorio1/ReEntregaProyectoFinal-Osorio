import React, { useEffect, useState } from "react";
import ItemList from "./ItemList";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../services/firebase.js";

const ItemListContainer = ({ sexo }) => {
  const [animales, setAnimales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const animalesRef = collection(db, "animales");

    const q = sexo
      ? query(animalesRef, where("sexo", "==", sexo))
      : animalesRef;

    getDocs(q)
      .then((snapshot) => {
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setAnimales(items);
      })
      .catch((error) => console.log("Error obteniendo animales:", error))
      .finally(() => setLoading(false));
  }, [sexo]);

  if (loading) {
    return <p className="nosotros-container p">cargando animales...</p>;
  }

  return (
    <div className="itemlist-container">
      <h2 className="footer p">Lista de Bovinos</h2>
      <ItemList items={animales} />
    </div>
  );
};

export default ItemListContainer;
