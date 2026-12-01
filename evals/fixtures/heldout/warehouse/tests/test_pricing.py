import unittest

from app.pricing.calc import total, apply_discount
from app.pricing.engine import price_order


class PricingTest(unittest.TestCase):
    def test_total_simple(self):
        self.assertEqual(total([{"price": 2.5, "qty": 2}]), 5.0)

    def test_discount(self):
        self.assertEqual(apply_discount(100, 10), 90)

    def test_legacy_rule(self):
        order = {"items": [{"price": 100, "qty": 1}], "rule": "legacy"}
        self.assertEqual(price_order(order), 93)


if __name__ == "__main__":
    unittest.main()
