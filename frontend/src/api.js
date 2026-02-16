/** Simple API client. Base URL for backend. */
const BASE = "http://localhost:8000";

export async function getCart() {
  const res = await fetch(`${BASE}/cart`);
  if (!res.ok) throw new Error("Failed to fetch cart");
  return res.json();
}

export async function addToCart(name, price, quantity) {
  const res = await fetch(`${BASE}/cart/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price, quantity: Number(quantity) }),
  });
  if (!res.ok) throw new Error("Failed to add item");
  return res.json();
}

export async function checkout(discountCode) {
  const res = await fetch(`${BASE}/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ discount_code: discountCode || null }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Checkout failed");
  }
  return res.json();
}

export async function adminGenerateCoupon() {
  const res = await fetch(`${BASE}/admin/generate-coupon`, {
    method: "POST",
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to generate coupon");
  }
  return res.json();
}

export async function getAdminStats() {
  const res = await fetch(`${BASE}/admin/stats`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
}
