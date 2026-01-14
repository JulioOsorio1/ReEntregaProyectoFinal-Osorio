import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase.js";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);

    const docRef = doc(db, "animales", id);

    getDoc(docRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setItem({ id: snapshot.id, ...snapshot.data() });
          setNotFound(false);
        } else {
          setNotFound(true);
        }
      })
      .catch((error) => {
        console.log("Error obteniendo animal:", error);
        setNotFound(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="nosotros-container p">cargando animal ...</p>;
  }
  return <ItemDetail item={item} />;
};

export default ItemDetailContainer;
