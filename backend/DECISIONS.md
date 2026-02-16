# Design Decisions

## 1. In-memory storage

**Context:** Need a place to keep cart, orders, and coupons.

**Options considered:**
- Database (SQLite, PostgreSQL)
- In-memory Python dict/list

**Choice:** In-memory dict/list (module-level `cart`, `orders`, `coupons` in `services.py`).

**Why:** Matches assignment requirement (“in-memory only”), no setup, and fastest to implement. Data is lost on restart.

---

## 2. Coupon generation logic

**Context:** “Every Nth order generates a discount coupon” with N=3.

**Options considered:**
- Generate coupon when order count reaches 3, 6, 9, … (after each Nth checkout).
- Generate only via admin; checkout never auto-generates.

**Choice:** After each checkout, if `order_count % 3 == 0`, generate one new coupon and return it in the checkout response. Admin can also call “generate coupon” when the same condition holds (e.g. to get an extra coupon at that milestone).

**Why:** Fits “every 3rd order generates a coupon” and keeps logic in one place (`generate_coupon()` in services). Admin API reuses the same rule.

---

## 3. API structure

**Context:** Expose cart, checkout, and admin over HTTP.

**Options considered:**
- REST-style resources (e.g. `GET /cart/items`, `POST /cart/items`).
- Few, flat endpoints as specified.

**Choice:** Flat endpoints: `POST /cart/add`, `GET /cart`, `POST /checkout`, `POST /admin/generate-coupon`, `GET /admin/stats`.

**Why:** Matches the assignment spec and keeps the API small and easy to call from the frontend.

---

## 4. Service layer separation

**Context:** Where to put business logic vs HTTP handling.

**Options considered:**
- All logic in FastAPI route handlers.
- Separate module for domain logic, routes only parse/respond.

**Choice:** Logic in `services.py` (cart, checkout, coupon validation, nth-order rule, stats). `main.py` only handles HTTP and calls services.

**Why:** Easier to unit test (e.g. `test_services.py`) without starting the app, and keeps routes thin and readable.

---

## 5. Hardcoded N and X

**Context:** “Every 3rd order” (N=3) and “10% discount” (X=10).

**Options considered:**
- Env vars or config file.
- Constants in code.

**Choice:** Constants in `services.py`: `NTH_ORDER = 3`, `DISCOUNT_PERCENT = 10`.

**Why:** Assignment says “hardcode N=3” and “hardcode X=10”. Constants make them easy to find and change later without extra config.

---

## 6. Single-cart assumption

**Context:** How many carts exist.

**Options considered:**
- Per-user or per-session carts (would need auth or session IDs).
- One global cart for the app.

**Choice:** Single global cart in `services.py`. No auth or session.

**Why:** Assignment says “single global cart” and “no authentication”. Simplest implementation.
