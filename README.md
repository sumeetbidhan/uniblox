# Minimal Ecommerce (Full-Stack Assignment)

Simple ecommerce: add to cart, checkout with optional discount code, every 3rd order generates a 10% coupon. In-memory only; no database.

## Quick start

**Backend (FastAPI)**

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Runs at `http://localhost:8000`. API docs: `http://localhost:8000/docs`.

**Frontend (React + Vite)**

```bash
cd frontend
npm install
npm run dev
```

Runs at `http://localhost:5173`. Ensure the backend is running so API calls work.

## Project layout

- **backend/** — FastAPI app, in-memory store, admin and cart/checkout APIs. See `backend/README.md` for API details and `backend/DECISIONS.md` for design notes.
- **frontend/** — React UI: add item, cart, discount code, checkout, order summary, admin stats. No UI library; minimal CSS.

## Tests

```bash
cd backend
pytest test_services.py -v
```

Tests cover discount calculation, coupon validation (single-use), and every-3rd-order coupon generation.
