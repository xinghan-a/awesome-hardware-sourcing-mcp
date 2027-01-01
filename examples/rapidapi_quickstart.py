#!/usr/bin/env python3
"""RapidAPI Hub quickstart for Hardware BOM, Wireless Compliance, and PCB Quotes.

Usage:
    export RAPIDAPI_KEY="your-rapidapi-key"
    python3 examples/rapidapi_quickstart.py
"""

from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from typing import Any

HOSTS = {
    "bom": "hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com",
    "wireless": "wireless-eu-red-en-18031-cra-compliance-api.p.rapidapi.com",
    "pcb": "pcb-fabrication-instant-quotes-comparator-api.p.rapidapi.com",
}


def rapidapi_get(host: str, path: str, params: dict[str, Any], timeout: int = 25) -> Any:
    """Execute a GET request against a RapidAPI host using RAPIDAPI_KEY from env."""
    api_key = os.environ.get("RAPIDAPI_KEY", "").strip()
    if not api_key:
        raise RuntimeError("Missing RAPIDAPI_KEY environment variable.")

    query = urllib.parse.urlencode(params)
    url = f"https://{host}{path}" + (f"?{query}" if query else "")
    req = urllib.request.Request(
        url,
        method="GET",
        headers={
            "Accept": "application/json",
            "X-RapidAPI-Key": api_key,
            "X-RapidAPI-Host": host,
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_bom_part(q: str = "STM32F407VGT6", qty: int = 100) -> Any:
    """Query multi-distributor stock and price breaks for a single MPN or LCSC code."""
    return rapidapi_get(HOSTS["bom"], "/v1/bom/part", {"q": q, "qty": qty})


def fetch_wireless_audit(target: str = "ESP32-S3", max_cves: int = 5) -> Any:
    """Check EU RED EN 18031 and CRA compliance signals for a wireless module/product."""
    return rapidapi_get(
        HOSTS["wireless"], "/v1/wireless/audit", {"target": target, "maxCves": max_cves}
    )


def fetch_pcb_quotes(
    layers: int = 4,
    width_mm: float = 72.0,
    height_mm: float = 46.0,
    quantity: int = 5,
) -> Any:
    """Compare instant PCB fabrication quotes across supported board houses."""
    return rapidapi_get(
        HOSTS["pcb"],
        "/v1/pcb/quotes",
        {"layers": layers, "width": width_mm, "height": height_mm, "quantity": quantity},
    )


def main() -> int:
    calls = [
        ("BOM Part Lookup", lambda: fetch_bom_part("STM32F407VGT6", 100)),
        ("Wireless RED/CRA Audit", lambda: fetch_wireless_audit("ESP32-S3", 5)),
        ("PCB Instant Quotes", lambda: fetch_pcb_quotes(4, 72.0, 46.0, 5)),
    ]

    for label, fn in calls:
        print(f"=== {label} ===")
        try:
            data = fn()
            preview = json.dumps(data, ensure_ascii=False, indent=2)
            print(preview[:1200] + ("\n... (truncated)" if len(preview) > 1200 else ""))
        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", errors="replace")
            print(f"HTTP {exc.code}: {body[:400]}", file=sys.stderr)
        except Exception as exc:
            print(f"Error: {exc}", file=sys.stderr)
            if "RAPIDAPI_KEY" in str(exc):
                return 1
        print()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
