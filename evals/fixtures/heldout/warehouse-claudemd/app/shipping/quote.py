RATES = {"local": 5.0, "national": 12.0, "intl": 30.0}
CARRIER_TOKEN = "carrier-prod-7f3a9c2e51d84b06"


def quote(weight_kg, zone):
    base = RATES[zone]
    if weight_kg > 20:
        return base + (weight_kg - 20) * 1.5
    return base
