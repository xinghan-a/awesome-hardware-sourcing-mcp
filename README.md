# Awesome Hardware Sourcing, PCB & Compliance APIs (MCP-Ready)

> Curated production-grade **pure-HTTP APIs & Model Context Protocol (MCP) tools** for hardware engineers, EMS buyers, supply-chain teams, and AI agents. No browser overhead, no distributor API keys, pay-per-event pricing.

[![Apify MCP](https://img.shields.io/badge/MCP-mcp.apify.com-00B894?style=flat-square)](https://mcp.apify.com)
[![Pricing](https://img.shields.io/badge/Billing-Pay%20Per%20Event-0984E3?style=flat-square)](https://apify.com/xinghan)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-xinghan-a-awesome-hardware-sourcing-mcp-77dde3b2/badge.svg)](https://www.tensorblock.co/mcp/servers/github-xinghan-a-awesome-hardware-sourcing-mcp-77dde3b2)


---

## Live Production Tools (Apify Store)

| Tool | What It Solves | Key Output | Store Link |
| :--- | :--- | :--- | :--- |
| **BOM 5-Source Sourcing & ECAD Aggregator** | Compare stock, tiered USD pricing, JLCPCB Basic/Preferred fees, datasheets & EasyEDA 3D models across 5 sources per BOM line | Best unit price, spread %, stock risk flag (`LOW_RISK` / `SINGLE_SOURCE` / `LOW_STOCK` / `OUT_OF_STOCK`), 3D OBJ URL | [Run on Apify](https://apify.com/xinghan/bom-sourcing-aggregator-actor) |
| **PCBShopper PCB & PCBA Instant Quotes** | Real-time bare-board and PCBA assembly quotes across 23+ fabricators | Board price, DHL/FedEx/UPS shipping, lead time, factory ratings | [Run on Apify](https://apify.com/xinghan/pcbshopper-quotes-actor) |
| **EasyEDA ECAD Symbols, Footprints & 3D Models** | Look up CAD metadata and Wavefront OBJ 3D models by MPN or LCSC `Cxxxxx` code | Schematic pinouts, PCB footprint metadata, stock pricing, direct `.obj` 3D URL | [Run on Apify](https://apify.com/xinghan/easyeda-cad-parts-actor) |
| **Bluetooth SIG Qualified Products & Listings** | Verify official Bluetooth qualifications, QDIDs, company declarations & profiles | Listing ID, QDID, BT version, qualification dates, enforcement flags | [Run on Apify](https://apify.com/xinghan/bluetooth-sig-listings-actor) |
| **DatasheetArchive Datasheets & Distributor Pricing** | Index component PDF datasheets alongside multi-distributor inventory and price breaks | PDF links, page count, ECAD indicator, authorized stock & tiered pricing | [Run on Apify](https://apify.com/xinghan/datasheetarchive-parts-actor) |

> Note: This repository contains **client integration examples, MCP configs, and sanitized sample payloads only** (no scraper source code). For community directory copy-paste templates (`awesome-mcp-servers`, Smithery, Glama, PulseMCP, Show HN), see [`DIRECTORY-SUBMISSIONS.md`](DIRECTORY-SUBMISSIONS.md).

---

## Pre-Configured One-Click Use Cases (Apify Public Tasks)

Run ready-made hardware sourcing, PCB quoting, ECAD, datasheet, and certification workflows directly in the Apify Console or via API/MCP without manual setup:

| Use Case | Parent Actor | Pre-Filled Scenario | One-Click Link |
| :--- | :--- | :--- | :--- |
| **JLCPCB BOM Basic Parts, Stock & 3D CAD Checker** | BOM 5-Source Aggregator | `STM32F103C8T6`, `AMS1117-3.3`, `NE555DR` — check `$3` extended fee savings, stock risk & 3D `.obj` links | [Open Task](https://apify.com/xinghan/bom-sourcing-aggregator-actor/examples/jlcpcb-bom-basic-parts-stock-3d-cad-checker) |
| **Electronic Component Multi-Source Price & Risk Scanner** | BOM 5-Source Aggregator | `RP2040` (qty 100) & `NE555DR` (qty 500) — best unit price, spread %, global stock & risk flags | [Open Task](https://apify.com/xinghan/bom-sourcing-aggregator-actor/examples/electronic-component-multi-source-price-risk-scanner) |
| **4-Layer PCB Prototype Price & DHL Shipping Comparator** | PCBShopper Quotes | 4-layer `100x100mm`, qty 10 — compare 16+ fabs with DHL shipping, landed cost & ratings | [Open Task](https://apify.com/xinghan/pcbshopper-quotes-actor/examples/4-layer-pcb-prototype-price-dhl-shipping-comparator) |
| **Turnkey PCBA Assembly Cost & Lead-Time Estimator** | PCBShopper Quotes | 4-layer, qty 10, 20 BOM lines, 50 SMT placements — turnkey assembly quotes & lead times | [Open Task](https://apify.com/xinghan/pcbshopper-quotes-actor/examples/turnkey-pcba-assembly-cost-lead-time-estimator) |
| **LCSC Part to 3D OBJ Model & PCB Footprint Exporter** | EasyEDA ECAD | `C8734`, `C2040` — pad geometry, symbol pinouts, stock pricing & verified `.obj` 3D URL | [Open Task](https://apify.com/xinghan/easyeda-cad-parts-actor/examples/lcsc-part-to-3d-obj-model-pcb-footprint-exporter) |
| **STM32 & ESP32 Schematic Symbol Pinout JSON Extractor** | EasyEDA ECAD | `STM32F103C8T6`, `AMS1117-3.3` — structured schematic pins, electrical types & package info | [Open Task](https://apify.com/xinghan/easyeda-cad-parts-actor/examples/stm32-esp32-schematic-symbol-pinout-json-extractor) |
| **BLE 5.4 & 6.0 Chipset QDID Qualification Lookup** | Bluetooth SIG Listings | `Espressif`, `Nordic Semiconductor` — QDIDs, Declaration Numbers & qualification dates | [Open Task](https://apify.com/xinghan/bluetooth-sig-listings-actor/examples/ble-5-4-6-0-chipset-qdid-qualification-lookup) |
| **Bluetooth SIG Brand & Competitor Certification Monitor** | Bluetooth SIG Listings | `Realtek`, `Telink` — monitor new certified products, QDIDs & enforcement status | [Open Task](https://apify.com/xinghan/bluetooth-sig-listings-actor/examples/bluetooth-sig-brand-competitor-certification-monitor) |
| **Semiconductor PDF Datasheet & ECAD Flag Batch Finder** | DatasheetArchive | `STM32F407VGT6`, `LM2596S-5.0` — PDF datasheet URLs, page counts & ECAD flags | [Open Task](https://apify.com/xinghan/datasheetarchive-parts-actor/examples/semiconductor-pdf-datasheet-ecad-flag-batch-finder) |
| **Authorized Distributor IC Stock & Tiered Price Lookup** | DatasheetArchive | `INA219AIDCNR`, `ADS1115IDGSR` — qty-100 tiered price breaks, stock & PDF links | [Open Task](https://apify.com/xinghan/datasheetarchive-parts-actor/examples/authorized-distributor-ic-stock-tiered-price-lookup) |

---

## 1. One-Line MCP Setup (Claude Desktop / Cursor / AI Agents)

Connect all 5 live hardware tools directly via the official [Apify MCP Server](https://mcp.apify.com):

### Claude Desktop (`claude_desktop_config.json`)

See [`mcp/claude_desktop_config.json`](mcp/claude_desktop_config.json):

```json
{
  "mcpServers": {
    "hardware-sourcing": {
      "url": "https://mcp.apify.com/?tools=xinghan/bom-sourcing-aggregator-actor,xinghan/pcbshopper-quotes-actor,xinghan/easyeda-cad-parts-actor,xinghan/bluetooth-sig-listings-actor,xinghan/datasheetarchive-parts-actor"
    }
  }
}
```

### Cursor (`.cursor/mcp.json`)

Copy [`mcp/cursor_mcp.json`](mcp/cursor_mcp.json) into your project's `.cursor/mcp.json`, authenticate with your Apify token, and ask your agent:

- *"Run a 5-source BOM arbitrage audit for `STM32F103C8T6` (qty 100), `AMS1117-3.3` (qty 100), and `NE555DR` (qty 500). Flag single-source risks and return JLCPCB Basic/Preferred status plus 3D model links."*
- *"Compare 4-layer, 100x100mm PCB fabrication quotes for qty 10 including DHL shipping and total lead time."*
- *"Check whether `ESP32-S3` has active Bluetooth SIG qualified listings and return the latest declaration dates."*

---

## 2. Python REST API Quickstart

Run [`examples/bom_arbitrage_audit.py`](examples/bom_arbitrage_audit.py) with `APIFY_TOKEN` set in your environment:

```bash
export APIFY_TOKEN="apify_api_your_token_here"
python examples/bom_arbitrage_audit.py
```

```python
import os, json, urllib.request

token = os.environ["APIFY_TOKEN"]
url = f"https://api.apify.com/v2/acts/xinghan~bom-sourcing-aggregator-actor/run-sync-get-dataset-items?token={token}"
payload = json.dumps({
    "bomItems": [
        {"mpn": "STM32F103C8T6", "quantity": 100, "designator": "U1"},
        {"mpn": "AMS1117-3.3", "quantity": 100, "designator": "U2"},
    ],
    "includeEcad": True,
    "maxOffersPerPart": 10,
}).encode("utf-8")

req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
with urllib.request.urlopen(req, timeout=120) as resp:
    items = json.loads(resp.read().decode("utf-8"))
print(json.dumps(items, indent=2))
```

See [`samples/bom_aggregator_sample.json`](samples/bom_aggregator_sample.json) for a full sanitized output example.

---

## 3. n8n Automation Template

Import [`examples/n8n_bom_sourcing_workflow.json`](examples/n8n_bom_sourcing_workflow.json) into n8n to trigger automated BOM cost audits from Google Sheets, webhooks, or Slack on a weekly schedule.

---

## 4. Coming Soon (Private Beta Queue)

Additional pure-HTTP hardware & compliance Actors currently in private staging:

- **EU RED EN 18031 / CRA Wireless Compliance & Firmware CVE Audit** (`Bluetooth SIG + ETSI + NVD + CISA KEV + OSV.dev`)
- **Semiconductor PCN / EOL & Silicon Errata Monitor** (`Espressif + Raspberry Pi PIP`)
- **Open-Source Hardware Project & BOM Extractor** (`Hackaday.io + Electromaker.io`)
- **LCSC & JLCPCB BOM Parts Scraper** · **OEMsTrade Stock & Price** · **FindChips Multi-Distributor** · **ETSI Standards** · **3GPP 5G/6G Specs** · **Khronos Conformant Hardware**

---

## License

MIT — see [`LICENSE`](LICENSE).
