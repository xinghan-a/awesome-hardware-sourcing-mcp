"""Minimal zero-dependency Python client for the BOM 5-Source Sourcing Aggregator on Apify."""

import json
import os
import sys
import urllib.request

ACTOR_ID = "xinghan~bom-sourcing-aggregator-actor"


def run_bom_audit(bom_items: list[dict], max_charge_usd: float = 0.25) -> list[dict]:
    token = os.environ.get("APIFY_TOKEN", "").strip()
    if not token:
        raise SystemExit("Set APIFY_TOKEN in your environment first.")

    url = (
        f"https://api.apify.com/v2/acts/{ACTOR_ID}/run-sync-get-dataset-items"
        f"?token={token}&maxTotalChargeUsd={max_charge_usd}"
    )
    payload = json.dumps(
        {
            "bomItems": bom_items,
            "includeEcad": True,
            "inStockOnly": False,
            "maxOffersPerPart": 10,
        }
    ).encode("utf-8")

    req = urllib.request.Request(
        url,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    sample_bom = [
        {"mpn": "STM32F103C8T6", "quantity": 100, "designator": "U1"},
        {"mpn": "AMS1117-3.3", "quantity": 100, "designator": "U2"},
        {"mpn": "NE555DR", "quantity": 500, "designator": "U3"},
    ]
    rows = run_bom_audit(sample_bom)
    for row in rows:
        print(
            f"{row.get('mpn'):16} | risk={row.get('supplyRisk', 'N/A'):13} "
            f"| best=${row.get('bestUnitPriceUsd')} | spreads={row.get('priceSpreadPct')}% "
            f"| jlc={row.get('jlcpcbLibraryType')}"
        )
    if "--json" in sys.argv:
        print(json.dumps(rows, indent=2))
