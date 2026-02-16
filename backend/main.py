"""FastAPI app: cart, checkout, admin APIs."""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from models import CartItem, CheckoutRequest, CheckoutResponse, AdminStatsResponse
import services

app = FastAPI(title="Minimal Ecommerce API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/cart/add")
def add_item(item: CartItem):
    """Add item to cart."""
    services.add_to_cart(name=item.name, price=item.price, quantity=item.quantity)
    return {"message": "Item added", "cart": services.get_cart()}


@app.get("/cart")
def get_cart():
    """Get current cart."""
    return {"cart": services.get_cart()}


@app.post("/checkout", response_model=CheckoutResponse)
def checkout(req: CheckoutRequest):
    """Checkout cart. Optional discount_code. Returns totals and maybe new coupon."""
    if not services.get_cart():
        raise HTTPException(status_code=400, detail="Cart is empty")
    result = services.checkout(req.discount_code)
    return result


@app.post("/admin/generate-coupon")
def admin_generate_coupon():
    """Generate a coupon if every-Nth-order rule is satisfied."""
    coupon = services.admin_generate_coupon()
    if coupon is None:
        raise HTTPException(
            status_code=400,
            detail=f"Coupon can only be generated every {services.NTH_ORDER} orders. Current order count: {services.order_count()}",
        )
    return {"coupon": coupon}


@app.get("/admin/stats", response_model=AdminStatsResponse)
def admin_stats():
    """Get store statistics."""
    return services.get_stats()
