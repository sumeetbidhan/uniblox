import { useState, useEffect } from "react";
import { getAdminStats, adminGenerateCoupon } from "../api";

export default function AdminStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [couponMsg, setCouponMsg] = useState("");

  async function loadStats() {
    setLoading(true);
    setError("");
    try {
      const data = await getAdminStats();
      setStats(data);
    } catch (err) {
      setError(err.message || "Failed to load stats");
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateCoupon() {
    setCouponMsg("");
    setError("");
    try {
      const data = await adminGenerateCoupon();
      setCouponMsg(`Generated: ${data.coupon}`);
      loadStats();
    } catch (err) {
      setError(err.message || "Failed to generate coupon");
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  if (loading && !stats) return <p>Loading stats…</p>;
  if (error && !stats) return <p className="error">{error}</p>;

  return (
    <div className="admin-stats">
      <h3>Admin — Store statistics</h3>
      <button type="button" onClick={loadStats}>Refresh stats</button>
      {stats && (
        <ul>
          <li>Total items purchased: {stats.total_items_purchased}</li>
          <li>Total revenue: ${stats.total_revenue.toFixed(2)}</li>
          <li>Total discount given: ${stats.total_discount_given.toFixed(2)}</li>
          <li>Coupons: {stats.coupons?.length ?? 0}</li>
        </ul>
      )}
      {stats?.coupons?.length > 0 && (
        <details>
          <summary>Coupon list</summary>
          <ul className="coupon-list">
            {stats.coupons.map((c) => (
              <li key={c.code}>
                <code>{c.code}</code> — {c.discount_percent}% {c.used ? "(used)" : ""}
              </li>
            ))}
          </ul>
        </details>
      )}
      <div className="admin-actions">
        <button type="button" onClick={handleGenerateCoupon}>
          Generate coupon (if rule satisfied)
        </button>
        {couponMsg && <p className="success">{couponMsg}</p>}
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}
