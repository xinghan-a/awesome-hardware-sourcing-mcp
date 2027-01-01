# MCP Directory & Community Submission Kit

Copy-paste templates for submitting the 5 live Apify Store Actors, 10 Public Actor Tasks, and this zero-source showcase repo ([awesome-hardware-sourcing-mcp](https://github.com/xinghan-a/awesome-hardware-sourcing-mcp)). Every paid run by a new user unlocks **`+1` extra monthly Apify Actor publishing slot**.

---

## 1. Repository Metadata (GitHub Topics) — DONE

Applied on `https://github.com/xinghan-a/awesome-hardware-sourcing-mcp`:

```text
apify, bluetooth, bom, easyeda, electronics, hardware, jlcpcb, lcsc, mcp, mcp-server, pcb
```

Homepage: `https://apify.com/xinghan`

---

## 2. MCP Directory Submission Values (One-Line Copy-Paste)

- **Name**: `Hardware Sourcing, PCB & Compliance MCP Toolkit`
- **Public GitHub Repo**: `https://github.com/xinghan-a/awesome-hardware-sourcing-mcp`
- **Remote MCP URL (`streamable-http`)**:
  `https://mcp.apify.com/?tools=xinghan/bom-sourcing-aggregator-actor,xinghan/pcbshopper-quotes-actor,xinghan/easyeda-cad-parts-actor,xinghan/bluetooth-sig-listings-actor,xinghan/datasheetarchive-parts-actor`
- **Auth**: Apify OAuth or `Authorization: Bearer <APIFY_TOKEN>`
- **Short Description** (`<=160` chars):
  `Pure-HTTP MCP tools for 5-source electronics BOM arbitrage, PCB/PCBA quotes, EasyEDA 3D models, datasheets & Bluetooth SIG QDID lookups.`
- **Category**: `Developer Tools` / `Hardware & IoT` / `Data Extraction`
- **License**: `MIT` (docs, MCP configs & client examples; hosted pay-per-event on Apify)

### Awesome Lists Entry Format

- **`TensorBlock/awesome-mcp-servers`** (`docs/hardware--iot.md`):
  ```markdown
  - [xinghan-a/awesome-hardware-sourcing-mcp](https://github.com/xinghan-a/awesome-hardware-sourcing-mcp): Hosted pure-HTTP MCP toolkit on Apify for electronics BOM sourcing, PCB/PCBA quoting, EasyEDA CAD extraction, datasheets, and Bluetooth SIG verification. Tools (5): `bom-sourcing-aggregator-actor` (5-source LCSC/JLCPCB/OEMsTrade/FindChips/DatasheetArchive pricing, stock risk & 3D OBJ links), `pcbshopper-quotes-actor` (23+ PCB/PCBA fabs with shipping), `easyeda-cad-parts-actor` (symbols, footprints & Wavefront `.obj` URLs), `bluetooth-sig-listings-actor` (QDIDs & declarations), and `datasheetarchive-parts-actor` (PDF datasheets & authorized price breaks). Endpoint: `https://mcp.apify.com/?tools=xinghan/bom-sourcing-aggregator-actor,xinghan/pcbshopper-quotes-actor,xinghan/easyeda-cad-parts-actor,xinghan/bluetooth-sig-listings-actor,xinghan/datasheetarchive-parts-actor`. Transport: `streamable-http`. Auth: Apify OAuth or `Authorization: Bearer <APIFY_TOKEN>`. Clients: Claude Desktop, Cursor, VS Code. Hosted pay-per-event on Apify; docs, configs & examples MIT.
  ```
- **`wong2/awesome-mcp-servers`** (`README.md` → `## Community Servers`):
  ```markdown
  - **[Hardware Sourcing, PCB & Compliance (Apify)](https://github.com/xinghan-a/awesome-hardware-sourcing-mcp)** - Remote MCP toolkit via `mcp.apify.com` for 5-source electronics BOM pricing & JLCPCB stock/risk checks, PCBShopper 23+ fab PCB/PCBA quotes, EasyEDA symbols/footprints/3D OBJ models, PDF datasheets, and Bluetooth SIG QDID lookups.
  ```

---

## 3. Launch Post A — English Hardware & AI Communities (`Show HN` / `r/PrintedCircuitBoard` / `r/MCP`)

> Tip: Post as a builder sharing what broke in your own hardware workflow — avoid hype words or promo links on line 1. Reply promptly to technical questions.

### Show HN

**Title**: `Show HN: Zero-browser HTTP APIs & MCP tools for BOM arbitrage, PCB quotes, and EasyEDA 3D CAD`

**Body**:
```text
Every time I price a small-batch PCB prototype, I end up with 6 browser tabs open: checking whether a part is JLCPCB Basic vs Extended (to avoid the $3 feeder fee per line), cross-checking LCSC/OEMsTrade/FindChips stock, downloading a PDF datasheet, grabbing an EasyEDA 3D model, and running a PCBShopper quote to compare landed DHL cost.

So I wrapped the public JSON/SSR endpoints into 5 lightweight pure-HTTP APIs (no headless browsers, 128–256 MB RAM, <$0.001 compute per typical run) and exposed them over Apify's Streamable HTTP MCP server so Claude Desktop or Cursor can run the audit directly from a KiCad/Altium BOM:

- BOM 5-Source Aggregator: LCSC/JLCPCB (Basic/Preferred fee flag) + OEMsTrade + FindChips + DatasheetArchive + EasyEDA 3D `.obj` URL per MPN, outputting best unit price, spread %, and risk flags (`LOW_RISK` / `SINGLE_SOURCE` / `LOW_STOCK` / `OUT_OF_STOCK`).
- PCBShopper Quotes: instant bare-board (16+ fabs) & turnkey PCBA (7+ fabs) quotes with DHL/FedEx/UPS shipping, turnaround days, and ratings.
- EasyEDA ECAD: LCSC C-code or MPN -> schematic pinouts, PCB pad geometry, and direct Wavefront `.obj` 3D model URL.
- Bluetooth SIG Listings: official QDID, Declaration Number, core spec version, and qualification/enforcement dates.
- DatasheetArchive: PDF datasheet links, page counts, ECAD flags, and qty-break distributor stock.

Free client examples (Claude/Cursor MCP JSON, Python REST script, n8n workflow, sanitized JSON output) and 10 one-click pre-filled tasks:
https://github.com/xinghan-a/awesome-hardware-sourcing-mcp

Curious what other pain points people hit in BOM costing or pre-compliance (I'm testing an EU RED EN 18031 / CRA + firmware CVE bundle next). Happy to answer questions about how the pure-HTTP parsers handle rate limits and schema validation.
```

### Reddit `r/PrintedCircuitBoard` (Engineering Workflow Angle)

**Title**: `Built a tiny CLI/API + MCP workflow to flag JLCPCB $3 Extended fees, check 5-source stock risk, and pull PCBShopper landed quotes`

**Body**:
```text
I got tired of manually checking every BOM line before ordering prototypes (especially catching Extended parts that add $3/line when a Basic/Preferred swap exists, and comparing real DHL-landed cost across 4-layer fabs).

I put together a small integration repo with ready-made Python / n8n / MCP configs backed by pure-HTTP endpoints (no browser scraping, works from KiCad/Altium CSV exports):
- 10 pre-configured one-click templates (no setup required to inspect inputs/schemas):
  - JLCPCB Basic/Extended + 5-source stock & 3D `.obj` check: https://apify.com/xinghan/bom-sourcing-aggregator-actor/examples/jlcpcb-bom-basic-parts-stock-3d-cad-checker
  - 4-layer 100x100mm PCB qty-10 + DHL shipping comparison: https://apify.com/xinghan/pcbshopper-quotes-actor/examples/4-layer-pcb-prototype-price-dhl-shipping-comparator
  - Turnkey PCBA qty-10 (20 BOM lines, 50 SMT): https://apify.com/xinghan/pcbshopper-quotes-actor/examples/turnkey-pcba-assembly-cost-lead-time-estimator
  - LCSC C-code -> EasyEDA 3D OBJ & footprint pads: https://apify.com/xinghan/easyeda-cad-parts-actor/examples/lcsc-part-to-3d-obj-model-pcb-footprint-exporter

Examples, MCP config, and sample JSON output (no credentials needed to browse):
https://github.com/xinghan-a/awesome-hardware-sourcing-mcp

(Hosted on Apify pay-per-event to cover cloud uptime; free tier users can still test small runs.) Feedback welcome — what sourcing checks would save you the most time before hitting "order"?
```

### Reddit `r/MCP` (Agent Tooling Angle)

**Title**: `5 pure-HTTP hardware engineering MCP tools (5-source BOM pricing, PCB/PCBA quotes, EasyEDA 3D CAD, datasheets, Bluetooth SIG)`

**Body**:
```text
If you're using Claude Desktop or Cursor on hardware/embedded projects, here's a single Streamable HTTP URL that wires up 5 electronics sourcing & compliance tools via `mcp.apify.com`:

```json
{
  "mcpServers": {
    "hardware-sourcing": {
      "url": "https://mcp.apify.com/?tools=xinghan/bom-sourcing-aggregator-actor,xinghan/pcbshopper-quotes-actor,xinghan/easyeda-cad-parts-actor,xinghan/bluetooth-sig-listings-actor,xinghan/datasheetarchive-parts-actor"
    }
  }
}
```

What you can ask your agent directly:
- "Audit this KiCad BOM (`STM32F103C8T6` x100, `AMS1117-3.3` x100, `NE555DR` x500) across LCSC/JLCPCB, OEMsTrade, FindChips, and DatasheetArchive. Flag single-source risks, `$3` JLCPCB Extended fees, and return EasyEDA `.obj` URLs."
- "Compare 4-layer 100x100mm PCB fabrication quotes for qty 10 including DHL shipping."
- "Verify active Bluetooth SIG QDIDs for Espressif / Nordic chips."

Docs, client scripts, n8n workflow, and 10 pre-filled one-click tasks:
https://github.com/xinghan-a/awesome-hardware-sourcing-mcp
```

---

## 4. Launch Post B — Apify Official Discord (`#showcase`)

```text
Just shipped a 5-tool pure-HTTP Hardware Sourcing, PCB & ECAD Actor suite (plus 10 Public Actor Tasks for SEO & one-click testing):

1. **BOM 5-Source Aggregator** (`from $20/1k`): concurrent LCSC/JLCPCB (Basic/Preferred fee flag) + OEMsTrade + FindChips + DatasheetArchive + EasyEDA 3D `.obj` links per BOM line — https://apify.com/xinghan/bom-sourcing-aggregator-actor
2. **PCBShopper PCB & PCBA Quotes** (`from $4/1k`): 16+ PCB fabs + 7+ PCBA fabs with landed DHL/FedEx/UPS shipping — https://apify.com/xinghan/pcbshopper-quotes-actor
3. **EasyEDA ECAD Parts** (`from $4/1k`): symbol pinouts, footprint pads & `.obj` 3D URLs — https://apify.com/xinghan/easyeda-cad-parts-actor
4. **Bluetooth SIG Listings** (`from $4/1k`): QDIDs, Declaration Numbers & enforcement flags — https://apify.com/xinghan/bluetooth-sig-listings-actor
5. **DatasheetArchive** (`from $4/1k`): PDF datasheets + distributor qty price breaks — https://apify.com/xinghan/datasheetarchive-parts-actor

Tech notes:
- 100% pure HTTP (no Playwright/browser overhead), locked to 128–256 MB RAM (256–512 MB for aggregator).
- Typical run cost: `$0.000–$0.001` platform compute, 8–12s latency, zero proxy requirement.
- Strict Draft-07 `dataset_schema.json` + upfront `ACTOR_MAX_PAID_DATASET_ITEMS` budget guards.
- Zero-source public MCP showcase repo (Claude/Cursor config, Python REST, n8n template, 10 Task links): https://github.com/xinghan-a/awesome-hardware-sourcing-mcp

Feedback on pricing, schemas, or next hardware compliance Actors welcome!
```

---

## 5. Launch Post C — 中文硬件 / 出海电子工程社区（V2EX `/go/share`、立创社区 / 嵌入式出海群）

**标题**：`做了套免浏览器的硬件 BOM 5 源核价 + 海外 PCB 打样比价 API / MCP（直接接 Claude / Cursor）`

**正文**：
```text
平时做小批量 PCB 打样或海外接单，每次核一张 BOM 都要开一堆标签页：
1. 查某个料是不是 JLCPCB 基础库 / 优选库（避开 $3/种 的扩展库换料费）
2. 对比 LCSC、OEMsTrade、FindChips、DatasheetArchive 的现货和阶梯价差
3. 拉 PDF 手册、EasyEDA 原理图引脚 / 封装焊盘和 3D `.obj` 模型直链
4. 去 PCBShopper 比 16 家板厂 + 7 家贴片厂含 DHL/FedEx 运费的到手价和交期
5. 查芯片或竞品的 Bluetooth SIG 蓝牙 QDID 认证和日期

干脆把这些公开 JSON / SSR 接口封装成了 5 个纯 HTTP 云端接口（无浏览器、内存压在 128–256 MB，跑一次几秒钟、平台算力不到 $0.001），并整理好了可直接接到 Claude Desktop / Cursor / n8n 的 MCP 示范仓（不含爬虫源码，纯接入文档、Python 脚本、n8n 模板和脱敏样例 JSON）：

- 公开示范仓：https://github.com/xinghan-a/awesome-hardware-sourcing-mcp
- 10 个预填好参数的一键试跑场景（点开就能看输入和输出结构，不用自己配）：
  - JLCPCB 基础库省 $3 换料费 + 5 源核价 + 3D 模型：https://apify.com/xinghan/bom-sourcing-aggregator-actor/examples/jlcpcb-bom-basic-parts-stock-3d-cad-checker
  - 4 层板 100x100mm 打样 10 片含 DHL 运费比价：https://apify.com/xinghan/pcbshopper-quotes-actor/examples/4-layer-pcb-prototype-price-dhl-shipping-comparator
  - LCSC C 号转 EasyEDA 封装焊盘与 3D OBJ：https://apify.com/xinghan/easyeda-cad-parts-actor/examples/lcsc-part-to-3d-obj-model-pcb-footprint-exporter
  - BLE 5.4 / 6.0 芯片 QDID 认证查询：https://apify.com/xinghan/bluetooth-sig-listings-actor/examples/ble-5-4-6-0-chipset-qdid-qualification-lookup

后端托管在 Apify 按量计费（免费额度也够直接测试小批量 BOM）。欢迎做硬件/嵌入式/出海 PCBA 的朋友提建议，比如还缺哪些核价或合规检查（正在测试欧盟 RED EN 18031 / CRA 无线合规 + 固件 CVE 联审）。
```
