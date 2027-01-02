# Awesome Hardware Sourcing & Compliance MCP + RapidAPI Hub

[![Apify MCP](https://img.shields.io/badge/Apify-MCP%20Ready-00C7B7?logo=apify&logoColor=white)](https://mcp.apify.com/?tools=xinghan/bom-sourcing-aggregator-actor,xinghan/pcbshopper-quotes-actor,xinghan/easyeda-cad-parts-actor,xinghan/bluetooth-sig-listings-actor,xinghan/datasheetarchive-parts-actor)
[![RapidAPI Hub](https://img.shields.io/badge/RapidAPI%20Hub-12%20Live%20APIs-0055DA?logo=rapidapi&logoColor=white)](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/hardware-bom-multi-distributor-sourcing-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E.svg)](LICENSE)

Zero-source public showcase and client quickstart hub for **electronic component sourcing, 3D ECAD models, PCB fabrication quotes, semiconductor PCN/EOL alerts, and global wireless/telecom compliance intelligence**—accessible via **RapidAPI REST endpoints** and **Apify Store Actors / MCP**.

> **Zero-Source Notice:** This repository contains documentation, schemas, and client integration examples only. No proprietary scraper logic, credentials, or API keys are included. For community directory copy-paste templates (`awesome-mcp-servers`, Smithery, Glama, PulseMCP, Show HN), see [`DIRECTORY-SUBMISSIONS.md`](DIRECTORY-SUBMISSIONS.md).

---

## 1. 12 Live RapidAPI REST APIs

All APIs provide a free evaluation tier (`$0/mo`) with instant JSON responses over standard `X-RapidAPI-Key` authentication.

| # | API Name | Primary Endpoint | Core Use Case | Pricing Tiers (USD/mo) | RapidAPI Hub |
|---:|---|---|---|---|---|
| 1 | **Hardware BOM & Multi-Distributor Sourcing API** | `GET /v1/bom/part`<br>`POST /v1/bom/quote` | Multi-distributor stock, price breaks, and BOM cost rollup | `$0` / `$19` / `$59` / `$149` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/hardware-bom-multi-distributor-sourcing-api) |
| 2 | **EasyEDA & LCSC 3D ECAD Component API** | `GET /v1/ecad/component` | Footprint, schematic symbol, and 3D STEP/OBJ lookup by LCSC/MPN | `$0` / `$15` / `$49` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/easyeda-lcsc-3d-ecad-component-api) |
| 3 | **Wireless EU RED EN 18031 & CRA Compliance API** | `GET /v1/wireless/audit` | EU RED EN 18031 cybersecurity & Cyber Resilience Act readiness | `$0` / `$29` / `$89` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/wireless-eu-red-en-18031-cra-compliance-api) |
| 4 | **Semiconductor PCN, EOL & Security Advisory API** | `GET /v1/pcn/notices` | Product Change Notices, End-of-Life alerts, and silicon errata | `$0` / `$19` / `$49` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/semiconductor-pcn-eol-security-advisory-api) |
| 5 | **PCB Fabrication Instant Quotes Comparator API** | `GET /v1/pcb/quotes`<br>`POST /v1/pcb/quotes` | Multi-fab PCB manufacturing price & lead-time comparison | `$0` / `$19` / `$49` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/pcb-fabrication-instant-quotes-comparator-api) |
| 6 | **EU TED Public Tenders & Procurement API** | `GET /v1/tenders/search` | European Union Tenders Electronic Daily hardware & ICT notices | `$0` / `$19` / `$59` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/eu-ted-public-tenders-procurement-api1) |
| 7 | **3GPP 5G & 6G Specifications Archive API** | `GET /v1/3gpp/specs` | 3GPP Release 15–19 technical specifications & working-group docs | `$0` / `$19` / `$59` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/3gpp-5g-6g-specifications-archive-api) |
| 8 | **ETSI Telecom & EU RED Standards API** | `GET /v1/etsi/standards` | ETSI harmonized telecom & radio standards metadata lookup | `$0` / `$19` / `$49` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/etsi-telecom-eu-red-standards-api) |
| 9 | **Bluetooth SIG Qualified Products & QDID API** | `GET /v1/bluetooth/listings` | Bluetooth SIG QDID, Declaration ID, and profile qualification search | `$0` / `$19` / `$49` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/bluetooth-sig-qualified-products-qdid-api) |
| 10 | **Khronos Conformant GPU, Vulkan & OpenXR API** | `GET /v1/khronos/products` | Khronos Group conformant GPU, Vulkan, OpenGL, and OpenXR products | `$0` / `$15` / `$49` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/khronos-conformant-gpu-vulkan-openxr-api) |
| 11 | **Open-Source Hardware Projects & BOM API** | `GET /v1/projects/search`<br>`GET /v1/projects/detail` | Open-source hardware designs, licenses, and structured BOM lists | `$0` / `$15` / `$49` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/open-source-hardware-projects-bom-api) |
| 12 | **Electronic Datasheets & OEMsTrade Stock API** | `GET /v1/datasheets/search` | PDF datasheet links, specs, and OEMsTrade distributor stock checks | `$0` / `$19` / `$49` | [Open on RapidAPI](https://rapidapi.com/%E6%98%9F%E5%AF%92%E6%98%9F%E5%AF%92/api/electronic-datasheets-oemstrade-stock-api) |

---

## 2. 5 Live Apify Store Actors & 10 One-Click Public Tasks

Run batch hardware sourcing, ECAD extraction, and qualification lookups directly on Apify Cloud—or connect them to AI agents via Apify MCP.

### Live Apify Store Actors

| # | Actor | Focus | Store Link |
|---:|---|---|---|
| 1 | `xinghan/bom-sourcing-aggregator-actor` | Multi-distributor BOM stock & unit pricing aggregation | [Apify Store](https://apify.com/xinghan/bom-sourcing-aggregator-actor) |
| 2 | `xinghan/pcbshopper-quotes-actor` | Live PCB fabrication quotes across global board houses | [Apify Store](https://apify.com/xinghan/pcbshopper-quotes-actor) |
| 3 | `xinghan/easyeda-cad-parts-actor` | EasyEDA / LCSC schematic symbols, footprints & 3D models | [Apify Store](https://apify.com/xinghan/easyeda-cad-parts-actor) |
| 4 | `xinghan/bluetooth-sig-listings-actor` | Bluetooth SIG QDID & qualified product database search | [Apify Store](https://apify.com/xinghan/bluetooth-sig-listings-actor) |
| 5 | `xinghan/datasheetarchive-parts-actor` | Electronic component datasheets & cross-reference search | [Apify Store](https://apify.com/xinghan/datasheetarchive-parts-actor) |

### 10 One-Click Public Tasks

Launch pre-scoped hardware workflows directly from each Actor's public Store page:

| # | Public Task Preset | Backing Actor | Direct Link |
|---:|---|---|---|
| 1 | **JLCPCB BOM Basic Parts, Stock & 3D CAD Checker** | `xinghan/bom-sourcing-aggregator-actor` | [Open Task](https://apify.com/xinghan/bom-sourcing-aggregator-actor/examples/jlcpcb-bom-basic-parts-stock-3d-cad-checker) |
| 2 | **Electronic Component Multi-Source Price & Risk Scanner** | `xinghan/bom-sourcing-aggregator-actor` | [Open Task](https://apify.com/xinghan/bom-sourcing-aggregator-actor/examples/electronic-component-multi-source-price-risk-scanner) |
| 3 | **4-Layer PCB Prototype Price & DHL Shipping Comparator** | `xinghan/pcbshopper-quotes-actor` | [Open Task](https://apify.com/xinghan/pcbshopper-quotes-actor/examples/4-layer-pcb-prototype-price-dhl-shipping-comparator) |
| 4 | **Turnkey PCBA Assembly Cost & Lead-Time Estimator** | `xinghan/pcbshopper-quotes-actor` | [Open Task](https://apify.com/xinghan/pcbshopper-quotes-actor/examples/turnkey-pcba-assembly-cost-lead-time-estimator) |
| 5 | **LCSC Part to 3D OBJ Model & PCB Footprint Exporter** | `xinghan/easyeda-cad-parts-actor` | [Open Task](https://apify.com/xinghan/easyeda-cad-parts-actor/examples/lcsc-part-to-3d-obj-model-pcb-footprint-exporter) |
| 6 | **STM32 & ESP32 Schematic Symbol Pinout JSON Extractor** | `xinghan/easyeda-cad-parts-actor` | [Open Task](https://apify.com/xinghan/easyeda-cad-parts-actor/examples/stm32-esp32-schematic-symbol-pinout-json-extractor) |
| 7 | **BLE 5.4 & 6.0 Chipset QDID Qualification Lookup** | `xinghan/bluetooth-sig-listings-actor` | [Open Task](https://apify.com/xinghan/bluetooth-sig-listings-actor/examples/ble-5-4-6-0-chipset-qdid-qualification-lookup) |
| 8 | **Bluetooth SIG Brand & Competitor Certification Monitor** | `xinghan/bluetooth-sig-listings-actor` | [Open Task](https://apify.com/xinghan/bluetooth-sig-listings-actor/examples/bluetooth-sig-brand-competitor-certification-monitor) |
| 9 | **Semiconductor PDF Datasheet & ECAD Flag Batch Finder** | `xinghan/datasheetarchive-parts-actor` | [Open Task](https://apify.com/xinghan/datasheetarchive-parts-actor/examples/semiconductor-pdf-datasheet-ecad-flag-batch-finder) |
| 10 | **Authorized Distributor IC Stock & Tiered Price Lookup** | `xinghan/datasheetarchive-parts-actor` | [Open Task](https://apify.com/xinghan/datasheetarchive-parts-actor/examples/authorized-distributor-ic-stock-tiered-price-lookup) |

---

## 3. One-Line MCP Setup

Documentation site: [`xinghan-a.github.io/awesome-hardware-sourcing-mcp`](https://xinghan-a.github.io/awesome-hardware-sourcing-mcp/) · AI Catalog: [`.well-known/ai-catalog.json`](https://xinghan-a.github.io/awesome-hardware-sourcing-mcp/.well-known/ai-catalog.json)

### Option A — Remote Streamable HTTP (No Install)

Connect all 5 live hardware sourcing Actors to **Claude Desktop, Cursor, Windsurf, or any MCP-compatible client** using the Apify MCP endpoint:

```text
https://mcp.apify.com/?tools=xinghan/bom-sourcing-aggregator-actor,xinghan/pcbshopper-quotes-actor,xinghan/easyeda-cad-parts-actor,xinghan/bluetooth-sig-listings-actor,xinghan/datasheetarchive-parts-actor
```

### Example `mcp.json` Configuration

Ready-to-use config files: [`mcp/claude_desktop_config.json`](mcp/claude_desktop_config.json) and [`mcp/cursor_mcp.json`](mcp/cursor_mcp.json). Set `APIFY_TOKEN` in your environment (never commit tokens to Git):

```json
{
  "mcpServers": {
    "hardware-sourcing": {
      "url": "https://mcp.apify.com/?tools=xinghan/bom-sourcing-aggregator-actor,xinghan/pcbshopper-quotes-actor,xinghan/easyeda-cad-parts-actor,xinghan/bluetooth-sig-listings-actor,xinghan/datasheetarchive-parts-actor",
      "headers": {
        "Authorization": "Bearer ${APIFY_TOKEN}"
      }
    }
  }
}
```

### Option B — Local Stdio MCP Server (`npx` / Docker, Zero Dependencies)

This repository also ships a zero-dependency Node.js (`>=18`) thin-client stdio MCP server ([`bin/hardware-sourcing-mcp.mjs`](bin/hardware-sourcing-mcp.mjs), [`Dockerfile`](Dockerfile), [`glama.json`](glama.json)) that forwards calls directly to Apify (`Authorization: Bearer`) and RapidAPI (`X-RapidAPI-Key`)—**no scraper logic included, no tokens in URL query strings**.

```json
{
  "mcpServers": {
    "hardware-sourcing": {
      "command": "npx",
      "args": ["-y", "github:xinghan-a/awesome-hardware-sourcing-mcp"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN",
        "RAPIDAPI_KEY": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

| Tool Name | Backend | Key Required | Purpose |
| :--- | :---: | :---: | :--- |
| `bom_sourcing_audit` | Apify | `APIFY_TOKEN` | 5-source BOM pricing, JLCPCB Basic/Extended fee flags, stock risk & 3D `.obj` links |
| `pcb_fabrication_quotes` | Apify | `APIFY_TOKEN` | Bare PCB (16+ fabs) & turnkey PCBA (7+ fabs) quotes with DHL/FedEx/UPS shipping |
| `easyeda_ecad_lookup` | Apify | `APIFY_TOKEN` | Schematic symbol pinouts, footprint pad geometry & Wavefront `.obj` 3D URLs |
| `bluetooth_sig_lookup` | Apify | `APIFY_TOKEN` | Official Bluetooth SIG QDIDs, Declaration Numbers & enforcement flags |
| `datasheet_and_distributor_search` | Apify | `APIFY_TOKEN` | PDF datasheets, page counts, ECAD flags & authorized distributor price breaks |
| `rapidapi_bom_part_lookup` | RapidAPI | `RAPIDAPI_KEY` | Low-latency single-MPN multi-distributor stock & price breaks |
| `rapidapi_wireless_red_cra_audit` | RapidAPI | `RAPIDAPI_KEY` | EU RED EN 18031 cybersecurity & CRA wireless compliance audit signals |
| `rapidapi_semiconductor_pcn_notices` | RapidAPI | `RAPIDAPI_KEY` | Semiconductor PCN, EOL advisories & silicon errata notices |

Run locally via Docker:

```bash
docker build -t hardware-sourcing-mcp .
docker run --rm -i -e APIFY_TOKEN="$APIFY_TOKEN" -e RAPIDAPI_KEY="$RAPIDAPI_KEY" hardware-sourcing-mcp
```

Run tests (zero network calls):

```bash
npm test
```

---

## 4. RapidAPI Quickstart

Export your RapidAPI key as an environment variable before running any snippet:

```bash
export RAPIDAPI_KEY="your-rapidapi-key-here"
```

### cURL

```bash
curl -sS --get "https://hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com/v1/bom/part" \
  --data-urlencode "q=STM32F407VGT6" \
  --data-urlencode "qty=100" \
  -H "X-RapidAPI-Key: ${RAPIDAPI_KEY}" \
  -H "X-RapidAPI-Host: hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com"
```

### Python (Zero-Dependency Stdlib)

Full runnable script: [`examples/rapidapi_quickstart.py`](examples/rapidapi_quickstart.py)

```bash
python3 examples/rapidapi_quickstart.py
```

```python
import json
import os
import urllib.parse
import urllib.request

api_key = os.environ["RAPIDAPI_KEY"]
host = "hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com"
url = f"https://{host}/v1/bom/part?" + urllib.parse.urlencode({"q": "STM32F407VGT6", "qty": 100})

req = urllib.request.Request(
    url,
    headers={"X-RapidAPI-Key": api_key, "X-RapidAPI-Host": host},
)
with urllib.request.urlopen(req, timeout=20) as resp:
    print(json.dumps(json.loads(resp.read().decode("utf-8")), indent=2))
```

### Node.js 18+ (Native `fetch`)

Full runnable script: [`examples/rapidapi_quickstart.mjs`](examples/rapidapi_quickstart.mjs)

```bash
node examples/rapidapi_quickstart.mjs
```

```js
const host = "hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com";
const res = await fetch(`https://${host}/v1/bom/part?q=STM32F407VGT6&qty=100`, {
  headers: {
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": host,
  },
});
console.log(await res.json());
```

---

## 5. Apify Python REST & n8n Template

### Apify Synchronous Dataset Run (Python)

Full runnable script: [`examples/bom_arbitrage_audit.py`](examples/bom_arbitrage_audit.py) | Sanitized output sample: [`samples/bom_aggregator_sample.json`](samples/bom_aggregator_sample.json)

```python
import json
import os
import urllib.request

token = os.environ["APIFY_TOKEN"]
endpoint = (
    "https://api.apify.com/v2/acts/"
    "xinghan~bom-sourcing-aggregator-actor/"
    "run-sync-get-dataset-items"
)
payload = json.dumps({
    "bomItems": [
        {"mpn": "STM32F103C8T6", "quantity": 100, "designator": "U1"},
        {"mpn": "AMS1117-3.3", "quantity": 100, "designator": "U2"},
    ],
    "includeEcad": True,
    "maxOffersPerPart": 10,
}).encode("utf-8")

req = urllib.request.Request(
    endpoint,
    data=payload,
    method="POST",
    headers={
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    },
)
with urllib.request.urlopen(req, timeout=60) as resp:
    items = json.loads(resp.read().decode("utf-8"))
    print(json.dumps(items[:3], indent=2))
```

### n8n HTTP Request Node Template

Import or paste this node definition into n8n and bind your `RAPIDAPI_KEY` credential/env variable:

```json
{
  "name": "Hardware BOM Lookup (RapidAPI)",
  "type": "n8n-nodes-base.httpRequest",
  "typeVersion": 4.2,
  "position": [420, 300],
  "parameters": {
    "method": "GET",
    "url": "https://hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com/v1/bom/part",
    "sendQuery": true,
    "queryParameters": {
      "parameters": [
        {
          "name": "q",
          "value": "={{ $json.q || 'STM32F407VGT6' }}"
        },
        {
          "name": "qty",
          "value": "={{ $json.qty || 100 }}"
        }
      ]
    },
    "sendHeaders": true,
    "headerParameters": {
      "parameters": [
        {
          "name": "X-RapidAPI-Key",
          "value": "={{ $env.RAPIDAPI_KEY }}"
        },
        {
          "name": "X-RapidAPI-Host",
          "value": "hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com"
        }
      ]
    }
  }
}
```

---

## License

MIT License. See [LICENSE](LICENSE) for details.
