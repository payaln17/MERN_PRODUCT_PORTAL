import React, { useEffect, useState } from "react";
import API from "../api";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Public Product List</h2>
      <ul>
        {products.map((p) => (
          <li key={p._id}>
            {p.name} - ₹{p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
