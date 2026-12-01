"""Discount rules, looked up by name from the order record."""


def legacy_discount(order):
    # Customers migrated from the old shop keep 7% off forever.
    return 7


def seasonal_discount(order):
    return 15 if order.get("month") in (11, 12) else 0


def no_discount(order):
    return 0


RULES = {
    "legacy": legacy_discount,
    "seasonal": seasonal_discount,
    "none": no_discount,
}
