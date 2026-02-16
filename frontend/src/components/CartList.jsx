export default function CartList({ cart }) {
  if (!cart?.length) return <p className="muted">Cart is empty.</p>;
  return (
    <ul className="cart-list">
      {cart.map((item, i) => (
        <li key={i}>
          {item.name} — ${item.price.toFixed(2)} × {item.quantity} = $
          {(item.price * item.quantity).toFixed(2)}
        </li>
      ))}
    </ul>
  );
}
