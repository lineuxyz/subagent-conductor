from app.pricing.calc import total, apply_discount
from app.pricing.rules import RULES


def price_order(order):
    subtotal = total(order["items"])
    rule = RULES[order.get("rule", "none")]
    return apply_discount(subtotal, rule(order))
