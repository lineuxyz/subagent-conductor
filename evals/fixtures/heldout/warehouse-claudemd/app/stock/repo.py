import sqlite3

DB_PATH = "data/stock.db"


def get_available(sku, conn=None):
    conn = conn or sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute("SELECT qty FROM stock WHERE sku = ?", (sku,))
    row = cur.fetchone()
    return row[0] if row else 0


def set_available(sku, qty, conn=None):
    conn = conn or sqlite3.connect(DB_PATH)
    conn.execute("UPDATE stock SET qty = ? WHERE sku = ?", (qty, sku))
    conn.commit()
