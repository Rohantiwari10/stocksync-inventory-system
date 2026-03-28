import { useEffect, useState } from "react";
import { getProducts, addProduct, deleteProduct, updateProduct } from "./api";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: ""
  });

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await addProduct(form);
    setForm({ name: "", category: "", price: "", quantity: "" });
    loadProducts();
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };

  const handleUpdate = async (id) => {
    const qty = prompt("Enter new quantity:");
    if (qty) {
      await updateProduct(id, qty);
      loadProducts();
    }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = filtered.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory Dashboard</h1>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Add Product</h2>

      <form onSubmit={handleAdd}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category" />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" />
        <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantity" />
        <button>Add</button>
      </form>

      <h2>Total Value: ₹{total}</h2>

      <h2>Products</h2>

      {filtered.map(p => (
        <div key={p.id}>
          {p.name} - ₹{p.price} | Qty: {p.quantity}
          <button onClick={() => handleDelete(p.id)}>Delete</button>
          <button onClick={() => handleUpdate(p.id)}>Update</button>
        </div>
      ))}
    </div>
  );
}

export default App;