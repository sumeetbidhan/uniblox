"""Pydantic models for request/response bodies."""

from pydantic import BaseModel, Field


class CartItem(BaseModel):
    """Item to add to cart."""
    name: str
    price: float = Field(..., gt=0)
    quantity: int = Field(..., gt=0)


class CheckoutRequest(BaseModel):
    """Checkout request body."""
    discount_code: str | None = None


class CheckoutResponse(BaseModel):
    """Checkout response."""
    total_before_discount: float
    discount: float
    total_after_discount: float
    new_coupon_generated: str | None = None


class AdminStatsResponse(BaseModel):
    """Admin statistics response."""
    total_items_purchased: int
    total_revenue: float
    total_discount_given: float
    coupons: list[dict]
