"""Order totals and discounts."""


def total(items):
    """Sum price * qty for every line, in currency units with 2 decimals."""
    raw = sum(line["price"] * line["qty"] for line in items)
    return int(raw * 100) / 100


def apply_discount(price, pct):
    """Apply a percentage discount. pct is 0-100."""
    return price - price * pct / 100
