require("dotenv").config(); // Load environment variables

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection using .env variables
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("MySQL Connected...");
});

// ---------------- ROUTES ---------------- //

// GET all products
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch products" });
    }
    res.json(result);
  });
});

// ADD product
app.post("/products", (req, res) => {
  const { name, category, price, quantity } = req.body;

  const sql = "INSERT INTO products (name, category, price, quantity) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, category, price, quantity], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to add product" });
    }
    res.json({ message: "Product added successfully" });
  });
});

// UPDATE product quantity
app.put("/products/:id", (req, res) => {
  const { quantity } = req.body;
  const id = req.params.id;

  const sql = "UPDATE products SET quantity=? WHERE id=?";
  db.query(sql, [quantity, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to update product" });
    }
    res.json({ message: "Product updated successfully" });
  });
});

// DELETE product
app.delete("/products/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM products WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to delete product" });
    }
    res.json({ message: "Product deleted successfully" });
  });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});