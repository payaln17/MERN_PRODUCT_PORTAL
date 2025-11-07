import React, { useEffect, useState } from "react";
import API from "../api";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "" });
  const token = localStorage.getItem("token");

  const headers = { Authorization: `Bearer ${token}` };

  const fetchProducts = async () => {
    const { data } = await API.get("/products");
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async (e) => {
    e.preventDefault();
    await API.post("/products", form, { headers });
    fetchProducts();
    setForm({ name: "", price: "", category: "" });
  };

  const deleteProduct = async (id) => {
    await API.delete(`/products/${id}`, { headers });
    fetchProducts();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Dashboard</h2>

      <form onSubmit={addProduct}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <button type="submit">Add Product</button>
      </form>

      <h3>Your Products</h3>
      <ul>
        {products.map((p) => (
          <li key={p._id}>
            {p.name} - ₹{p.price} ({p.category})
            <button onClick={() => deleteProduct(p._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
