"""In-memory store and business logic for cart, orders, and coupons."""

import random
import string

# In-memory storage
cart: list[dict] = []
orders: list[dict] = []
coupons: dict[str, dict] = {}  # code -> { "discount_percent": 10, "used": False }

NTH_ORDER = 3
DISCOUNT_PERCENT = 10


def _generate_code(length: int = 6) -> str:
    """Generate a random alphanumeric coupon code."""
    return "".join(random.choices(string.ascii_uppercase + string.digits, k=length))


def add_to_cart(name: str, price: float, quantity: int) -> None:
    """Add item to cart. Appends as new line item (no merging by name)."""
    cart.append({"name": name, "price": price, "quantity": quantity})


def get_cart() -> list[dict]:
    """Return current cart."""
    return cart.copy()


def cart_total() -> float:
    """Sum of (price * quantity) for all items in cart."""
    return sum(item["price"] * item["quantity"] for item in cart)


def validate_coupon(code: str | None) -> tuple[bool, float]:
    """
    Check if coupon exists and is unused. Returns (valid, discount_percent).
    """
    if not code or not code.strip():
        return False, 0.0
    c = coupons.get(code.strip().upper())
    if not c or c.get("used"):
        return False, 0.0
    return True, c.get("discount_percent", 0)


def use_coupon(code: str) -> None:
    """Mark coupon as used."""
    if code in coupons:
        coupons[code]["used"] = True


def order_count() -> int:
    """Total number of orders (for nth-order rule)."""
    return len(orders)


def can_generate_coupon() -> bool:
    """True if current order count is divisible by N (every Nth order)."""
    return order_count() > 0 and order_count() % NTH_ORDER == 0


def generate_coupon() -> str | None:
    """
    If rule satisfied (order_count % N == 0), create and return new coupon code.
    Otherwise return None. Caller should only call when rule is satisfied.
    """
    if not can_generate_coupon():
        return None
    code = _generate_code()
    while code in coupons:
        code = _generate_code()
    coupons[code] = {"discount_percent": DISCOUNT_PERCENT, "used": False}
    return code


def checkout(discount_code: str | None) -> dict:
    """
    Process checkout: apply discount, record order, maybe generate coupon, clear cart.
    Returns dict with total_before_discount, discount, total_after_discount, new_coupon_generated.
    """
    total_before = cart_total()
    discount_amount = 0.0
    code_used = None

    valid, percent = validate_coupon(discount_code)
    if valid:
        discount_amount = total_before * (percent / 100)
        code_used = discount_code.strip().upper()

    total_after = total_before - discount_amount

    # Record order
    order = {
        "items": cart.copy(),
        "total_before_discount": total_before,
        "discount": discount_amount,
        "total_after_discount": total_after,
    }
    orders.append(order)

    if code_used:
        use_coupon(code_used)

    new_coupon = generate_coupon()

    # Clear cart
    cart.clear()

    return {
        "total_before_discount": total_before,
        "discount": discount_amount,
        "total_after_discount": total_after,
        "new_coupon_generated": new_coupon,
    }


def get_stats() -> dict:
    """Admin stats: total items, revenue, discount given, coupons list."""
    total_items = sum(
        item["quantity"]
        for order in orders
        for item in order["items"]
    )
    total_revenue = sum(o["total_after_discount"] for o in orders)
    total_discount = sum(o["discount"] for o in orders)
    coupon_list = [
        {"code": code, "discount_percent": data["discount_percent"], "used": data["used"]}
        for code, data in coupons.items()
    ]
    return {
        "total_items_purchased": total_items,
        "total_revenue": total_revenue,
        "total_discount_given": total_discount,
        "coupons": coupon_list,
    }


def admin_generate_coupon() -> str | None:
    """Generate coupon via admin API if rule (every Nth order) is satisfied."""
    return generate_coupon()
