import db from "../config/db.js";


export const getCart = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT c.id as cart_id, c.product_id, c.quantity,
              p.name, p.description, p.price, p.image,
              (c.quantity * p.price) as subtotal
       FROM cart c
       JOIN products p ON c.product_id = p.id`
    );
    const total = rows.reduce((acc, r) => acc + Number(r.subtotal || 0), 0);
    res.json({ items: rows, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};


export const addToCart = async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;
    const [[existing]] = await db.query(
      "SELECT * FROM cart WHERE product_id = ?",
      [product_id]
    );

    if (existing) {
      await db.query(
        "UPDATE cart SET quantity = quantity + ? WHERE id = ?",
        [quantity, existing.id]
      );
      return res.json({ message: "Updated quantity in cart" });
    }

    const [result] = await db.query(
      "INSERT INTO cart (product_id, quantity) VALUES (?, ?)",
      [product_id, quantity]
    );
    res.json({ message: "Added to cart", id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};


export const updateCart = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    await db.query("UPDATE cart SET quantity = ? WHERE id = ?", [quantity, id]);
    res.json({ message: "Cart updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};


export const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM cart WHERE id = ?", [id]);
    res.json({ message: "Item removed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};
