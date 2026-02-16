import { useState } from "react";

export default function AddItemForm({ onAdd, disabled }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("1");

  function handleSubmit(e) {
    e.preventDefault();
    const p = parseFloat(price);
    const q = parseInt(quantity, 10);
    if (!name.trim() || isNaN(p) || p <= 0 || isNaN(q) || q < 1) return;
    onAdd({ name: name.trim(), price: p, quantity: q });
    setName("");
    setPrice("");
    setQuantity("1");
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Item name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={disabled}
      />
      <input
        type="number"
        step="0.01"
        min="0.01"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        disabled={disabled}
      />
      <input
        type="number"
        min="1"
        placeholder="Qty"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        disabled={disabled}
      />
      <button type="submit" disabled={disabled}>
        Add to cart
      </button>
    </form>
  );
}
