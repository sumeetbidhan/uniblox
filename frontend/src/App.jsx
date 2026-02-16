import { useState, useEffect, useCallback } from "react";
import { getCart, addToCart, checkout } from "./api";
import AddItemForm from "./components/AddItemForm";
import CartList from "./components/CartList";
import CheckoutForm from "./components/CheckoutForm";
import OrderSummary from "./components/OrderSummary";
import AdminStats from "./components/AdminStats";
import "./App.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [orderResult, setOrderResult] = useState(null);
  const [error, setError] = useState("");

  const loadCart = useCallback(async () => {
    try {
      const data = await getCart();
      setCart(data.cart || []);
    } catch {
      setCart([]);
    }
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  async function handleAdd(item) {
    setError("");
    try {
      await addToCart(item.name, item.price, item.quantity);
      await loadCart();
    } catch (err) {
      setError(err.message || "Failed to add item");
    }
  }

  async function handleCheckout(discountCode) {
    setError("");
    try {
      const result = await checkout(discountCode);
      setOrderResult(result);
      await loadCart();
    } catch (err) {
      setError(err.message || "Checkout failed");
    }
  }

  const cartEmpty = !cart?.length;
  const showingSummary = orderResult != null;

  return (
    <div className="app">
      <h1>Minimal Store</h1>

      <section>
        <h2>Add item</h2>
        <AddItemForm onAdd={handleAdd} disabled={showingSummary} />
      </section>

      <section>
        <h2>Cart</h2>
        <CartList cart={cart} />
        <CheckoutForm
          onCheckout={handleCheckout}
          disabled={cartEmpty || showingSummary}
        />
        {error && <p className="error">{error}</p>}
      </section>

      {showingSummary && (
        <OrderSummary
          result={orderResult}
          onClear={() => setOrderResult(null)}
        />
      )}

      <section className="admin-section">
        <AdminStats />
      </section>
    </div>
  );
}
