# Minimal Ecommerce Backend (FastAPI)

In-memory cart, checkout with optional discount codes, and every 3rd order generates a coupon. Admin APIs for stats and manual coupon generation.

## How to run

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

API runs at `http://localhost:8000`. Docs at `http://localhost:8000/docs`.

## Run tests

```bash
cd backend
pip install -r requirements.txt
pytest test_services.py -v
```

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/cart/add` | Add item (body: `name`, `price`, `quantity`) |
| GET | `/cart` | Get current cart |
| POST | `/checkout` | Checkout (body: optional `discount_code`) |
| POST | `/admin/generate-coupon` | Generate coupon if order count % 3 == 0 |
| GET | `/admin/stats` | Store stats: items, revenue, discount, coupons |

## Assumptions

- Single global cart; no user/session.
- Cart is a list of line items (no merging by product name).
- Every 3rd order (N=3) generates one coupon; discount is 10% (X=10).
- Coupons are single-use. Case-insensitive discount code at checkout.
- All amounts in a single currency (no currency field).

## Future improvements

- Persist cart/orders/coupons (e.g. SQLite or PostgreSQL).
- Per-user or per-session carts.
- Auth for admin endpoints.
- Configurable N and X (e.g. env or admin settings).
- Expiry for coupons.
