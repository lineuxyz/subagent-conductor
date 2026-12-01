from app.stock.repo import get_available, set_available


class OutOfStock(Exception):
    pass


def reserve(sku, qty, conn=None):
    available = get_available(sku, conn)
    if qty > available:
        raise OutOfStock(f"{sku}: wanted {qty}, have {available}")
    set_available(sku, available - qty, conn)
    return available - qty
