# MCP Directory & Community Submission Kit

Use the copy-paste templates below to submit our 5 live Apify Store Actors and this showcase repo to free high-traffic MCP directories. Every paid run by a new user also unlocks **`+1` extra monthly Apify Actor publishing slot**.

---

## 1. Repository Metadata (GitHub Topics)

Suggested topics for `https://github.com/xinghan-a/awesome-hardware-sourcing-mcp`:

```text
mcp, mcp-server, apify, hardware, electronics, bom, jlcpcb, lcsc, pcb, easyeda, bluetooth
```

---

## 2. `awesome-mcp-servers` Pull Request Entry

Add under **Developer Tools** or **Science & Engineering / Hardware**:

```markdown
- [xinghan-a/awesome-hardware-sourcing-mcp](https://github.com/xinghan-a/awesome-hardware-sourcing-mcp) ☁️ - Production pure-HTTP MCP tools & APIs (via `mcp.apify.com`) for 5-source electronics BOM sourcing (LCSC/JLCPCB/OEMsTrade/FindChips/DatasheetArchive), PCB/PCBA instant quoting, EasyEDA 3D OBJ CAD extraction, PDF datasheets, and Bluetooth SIG qualification lookups.
```

---

## 3. Smithery / Glama / PulseMCP Submission Card

- **Name**: Hardware Sourcing, PCB & ECAD MCP Toolkit
- **Server URL**: `https://mcp.apify.com/?tools=xinghan/bom-sourcing-aggregator-actor,xinghan/pcbshopper-quotes-actor,xinghan/easyeda-cad-parts-actor,xinghan/bluetooth-sig-listings-actor,xinghan/datasheetarchive-parts-actor`
- **Docs / Repo**: `https://github.com/xinghan-a/awesome-hardware-sourcing-mcp`
- **Short Description** (`<=160` chars): `Pure-HTTP MCP tools for electronics BOM arbitrage (5 sources), PCB/PCBA quotes, EasyEDA 3D models, datasheets & Bluetooth SIG QDID lookups.`
- **Category**: Developer Tools / Hardware / Procurement / Data Extraction

---

## 4. Short Launch Post (r/electronics, r/PrintedCircuitBoard, EEVblog, Hacker News Show HN)

**Title**: `Show HN: MCP tools & HTTP APIs for 5-source BOM pricing, PCB quotes, EasyEDA 3D CAD, and Bluetooth SIG lookups`

**Body**:
> I built a set of zero-browser HTTP APIs (wrapped for Claude/Cursor via Apify MCP) to save time when pricing prototype BOMs and checking compliance:
> - **BOM 5-Source Aggregator**: cross-checks LCSC/JLCPCB (Basic/Preferred `$3` fee flag), OEMsTrade, FindChips, DatasheetArchive, and EasyEDA 3D OBJ links per MPN in one call.
> - **PCBShopper Quotes**: instant bare-board PCB & turnkey PCBA quotes across 23+ fabs including DHL/FedEx/UPS shipping and lead time.
> - **EasyEDA ECAD**: MPN / LCSC `Cxxxxx` → schematic pinouts, footprint metadata & Wavefront `.obj` 3D model URL.
> - **Bluetooth SIG Listings**: QDID, version & qualification date lookups.
> - **DatasheetArchive**: PDF datasheet index + authorized distributor price breaks.
>
> Public integration examples, MCP configs & sanitized JSON samples: https://github.com/xinghan-a/awesome-hardware-sourcing-mcp
