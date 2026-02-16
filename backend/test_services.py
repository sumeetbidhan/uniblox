"""Minimal pytest tests for services: discount, coupon validation, nth-order logic."""

import pytest
import services


def setup_function():
    """Reset in-memory state before each test."""
    services.cart.clear()
    services.orders.clear()
    services.coupons.clear()


def test_discount_calculation():
    """10% discount on 1000 should be 100."""
    services.add_to_cart("Item", 1000.0, 1)
    services.coupons["TEST10"] = {"discount_percent": 10, "used": False}
    result = services.checkout("TEST10")
    assert result["total_before_discount"] == 1000.0
    assert result["discount"] == 100.0
    assert result["total_after_discount"] == 900.0


def test_coupon_invalid_returns_no_discount():
    """Invalid or missing coupon gives zero discount."""
    services.add_to_cart("Item", 100.0, 1)
    result = services.checkout("INVALID")
    assert result["discount"] == 0.0
    assert result["total_after_discount"] == 100.0


def test_coupon_used_once():
    """Using same coupon twice: first checkout gets discount, second does not."""
    services.coupons["ONCE"] = {"discount_percent": 10, "used": False}
    services.add_to_cart("A", 100.0, 1)
    r1 = services.checkout("ONCE")
    assert r1["discount"] == 10.0
    services.add_to_cart("B", 100.0, 1)
    r2 = services.checkout("ONCE")
    assert r2["discount"] == 0.0


def test_nth_order_generates_coupon():
    """Every 3rd order generates a new coupon."""
    # Orders 1 and 2: no coupon
    for _ in range(2):
        services.add_to_cart("X", 1.0, 1)
        r = services.checkout(None)
        assert r["new_coupon_generated"] is None
    # Order 3: coupon generated
    services.add_to_cart("X", 1.0, 1)
    r = services.checkout(None)
    assert r["new_coupon_generated"] is not None
    assert len(r["new_coupon_generated"]) == 6


def test_can_generate_coupon_after_third_order():
    """can_generate_coupon is True when order_count is 3, 6, 9..."""
    assert services.can_generate_coupon() is False  # 0 orders
    for i in range(1, 4):
        services.add_to_cart("Y", 1.0, 1)
        services.checkout(None)
    # Now order_count is 3
    assert services.can_generate_coupon() is True
