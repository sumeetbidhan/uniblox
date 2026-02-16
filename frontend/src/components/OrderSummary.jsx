export default function OrderSummary({ result, onClear }) {
  if (!result) return null;
  return (
    <div className="order-summary">
      <h3>Order summary</h3>
      <p>Before discount: ${result.total_before_discount.toFixed(2)}</p>
      <p>Discount: ${result.discount.toFixed(2)}</p>
      <p><strong>Total: ${result.total_after_discount.toFixed(2)}</strong></p>
      {result.new_coupon_generated && (
        <p className="coupon">New coupon: <code>{result.new_coupon_generated}</code></p>
      )}
      <button type="button" onClick={onClear}>Done</button>
    </div>
  );
}
