import { useState } from "react";

export default function CheckoutForm({ onCheckout, disabled }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onCheckout(code.trim() || null);
    } catch (err) {
      setError(err.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form checkout-form">
      <input
        type="text"
        placeholder="Discount code (optional)"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        disabled={disabled}
      />
      <button type="submit" disabled={disabled || loading}>
        {loading ? "Checking out…" : "Checkout"}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
