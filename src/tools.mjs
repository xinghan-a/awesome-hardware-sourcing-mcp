export const SERVER_INFO = {
  name: "hardware-sourcing-mcp",
  version: "1.0.0",
};

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true,
};

export const TOOLS = [
  {
    name: "bom_sourcing_audit",
    title: "BOM 5-Source Sourcing & 3D CAD Audit",
    description:
      "Concurrently compare electronics BOM stock, tiered USD pricing, JLCPCB Basic/Preferred/Extended ($3 fee) status, PDF datasheets, and EasyEDA 3D OBJ links across LCSC/JLCPCB, OEMsTrade, FindChips, and DatasheetArchive via Apify. Requires APIFY_TOKEN.",
    inputSchema: {
      type: "object",
      properties: {
        bomItems: {
          type: "array",
          description: "Array of BOM line objects ({ mpn, quantity, designator?, manufacturer? }).",
          items: {
            type: "object",
            properties: {
              mpn: { type: "string", description: "Manufacturer part number (e.g. STM32F103C8T6)." },
              quantity: { type: "integer", minimum: 1, default: 1 },
              designator: { type: "string" },
              manufacturer: { type: "string" },
            },
            required: ["mpn"],
          },
        },
        bomCsv: {
          type: "string",
          description: "Optional CSV exported from KiCad, Altium, JLCPCB, or Excel.",
        },
        sources: {
          type: "array",
          items: { type: "string", enum: ["lcsc", "oemstrade", "findchips", "datasheetarchive"] },
          default: ["lcsc", "oemstrade", "findchips", "datasheetarchive"],
        },
        includeEcad: { type: "boolean", default: true },
        inStockOnly: { type: "boolean", default: false },
        maxOffersPerPart: { type: "integer", minimum: 1, maximum: 50, default: 10 },
        maxBomLines: { type: "integer", minimum: 1, maximum: 500, default: 50 },
        maxTotalChargeUsd: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Optional Apify per-run spending cap in USD (e.g. 0.25).",
        },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "pcb_fabrication_quotes",
    title: "PCB & PCBA Instant Fabrication Quotes",
    description:
      "Compare real-time bare-board PCB (16+ fabs) and turnkey PCBA assembly (7+ fabs) quotes including DHL/FedEx/UPS shipping, lead time, and factory ratings via PCBShopper on Apify. Requires APIFY_TOKEN.",
    inputSchema: {
      type: "object",
      properties: {
        mode: { type: "string", enum: ["fabrication", "assembly", "both"], default: "fabrication" },
        quantities: {
          type: "array",
          items: { type: "integer", minimum: 1 },
          minItems: 1,
          maxItems: 5,
          default: [10],
        },
        country: { type: "string", description: "ISO-2 shipping country (e.g. US, DE, GB).", default: "US" },
        sortBy: {
          type: "string",
          enum: ["cheapest_landed", "fastest", "rating", "board_price"],
          default: "cheapest_landed",
        },
        width: { type: "number", minimum: 1, default: 100 },
        height: { type: "number", minimum: 1, default: 100 },
        layers: { type: "integer", minimum: 1, maximum: 32, default: 2 },
        bomLines: { type: "integer", minimum: 1, default: 15 },
        smt: { type: "integer", minimum: 0, default: 30 },
        maxItems: { type: "integer", minimum: 1, maximum: 200, default: 50 },
        maxTotalChargeUsd: { type: "number", exclusiveMinimum: 0 },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "easyeda_ecad_lookup",
    title: "EasyEDA ECAD Symbols, Footprints & 3D Models",
    description:
      "Look up EasyEDA schematic symbol pinouts, PCB footprint pad geometries, stock pricing, and Wavefront .obj 3D model URLs by LCSC C-code or MPN via Apify. Requires APIFY_TOKEN.",
    inputSchema: {
      type: "object",
      properties: {
        queries: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          description: "LCSC C-codes (e.g. C8734) or MPNs (e.g. STM32F103C8T6).",
        },
        maxResultsPerQuery: { type: "integer", minimum: 1, maximum: 10, default: 1 },
        maxItems: { type: "integer", minimum: 1, maximum: 200, default: 20 },
        includePins: { type: "boolean", default: true },
        includePads: { type: "boolean", default: false },
        check3dModelAvailability: { type: "boolean", default: false },
        maxTotalChargeUsd: { type: "number", exclusiveMinimum: 0 },
      },
      required: ["queries"],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "bluetooth_sig_lookup",
    title: "Bluetooth SIG Qualified Products & QDID Lookup",
    description:
      "Query official Bluetooth SIG qualified designs, QDIDs, Declaration Numbers, core spec versions, and enforcement flags by vendor, chip family, or model via Apify. Requires APIFY_TOKEN.",
    inputSchema: {
      type: "object",
      properties: {
        searchQueries: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          description: "Companies, chipsets, model numbers, or QDIDs (e.g. Espressif, Nordic Semiconductor).",
        },
        includeDetails: { type: "boolean", default: true },
        searchEndProductList: { type: "boolean", default: true },
        maxResultsPerQuery: { type: "integer", minimum: 1, maximum: 500, default: 15 },
        maxTotalItems: { type: "integer", minimum: 1, maximum: 1000, default: 25 },
        maxTotalChargeUsd: { type: "number", exclusiveMinimum: 0 },
      },
      required: ["searchQueries"],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "datasheet_and_distributor_search",
    title: "DatasheetArchive PDFs & Distributor Pricing",
    description:
      "Search electronic component PDF datasheets, page counts, ECAD flags, and authorized distributor stock & qty-break pricing on DatasheetArchive via Apify. Requires APIFY_TOKEN.",
    inputSchema: {
      type: "object",
      properties: {
        queries: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          description: "MPNs or keywords (e.g. STM32F407VGT6, INA219AIDCNR).",
        },
        mode: { type: "string", enum: ["datasheets", "offers", "both"], default: "both" },
        bomQuantity: { type: "integer", minimum: 1, default: 100 },
        maxItems: { type: "integer", minimum: 1, maximum: 300, default: 50 },
        inStockOnly: { type: "boolean", default: false },
        maxTotalChargeUsd: { type: "number", exclusiveMinimum: 0 },
      },
      required: ["queries"],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "rapidapi_bom_part_lookup",
    title: "Fast Single-Part BOM Lookup (RapidAPI)",
    description:
      "Low-latency REST lookup for multi-distributor stock, price breaks, and sourcing signals for a single component MPN via RapidAPI. Requires RAPIDAPI_KEY.",
    inputSchema: {
      type: "object",
      properties: {
        q: { type: "string", description: "Part number / MPN (e.g. STM32F407VGT6)." },
        qty: { type: "integer", minimum: 1, default: 100, description: "Target quantity for tiered pricing." },
      },
      required: ["q"],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "rapidapi_wireless_red_cra_audit",
    title: "EU RED EN 18031 & CRA Wireless Audit (RapidAPI)",
    description:
      "Audit wireless chipset or device readiness against EU RED EN 18031 cybersecurity & Cyber Resilience Act signals via RapidAPI. Requires RAPIDAPI_KEY.",
    inputSchema: {
      type: "object",
      properties: {
        q: { type: "string", description: "Chipset, module, or product query (e.g. ESP32-S3)." },
      },
      required: ["q"],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "rapidapi_semiconductor_pcn_notices",
    title: "Semiconductor PCN, EOL & Errata Notices (RapidAPI)",
    description:
      "Search semiconductor Product Change Notices (PCN), End-of-Life (EOL) advisories, and silicon errata via RapidAPI. Requires RAPIDAPI_KEY.",
    inputSchema: {
      type: "object",
      properties: {
        q: { type: "string", description: "Vendor, family, or MPN query (e.g. ESP32 or RP2040)." },
      },
      required: ["q"],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
];

const APIFY_ACTORS = {
  bom_sourcing_audit: "xinghan~bom-sourcing-aggregator-actor",
  pcb_fabrication_quotes: "xinghan~pcbshopper-quotes-actor",
  easyeda_ecad_lookup: "xinghan~easyeda-cad-parts-actor",
  bluetooth_sig_lookup: "xinghan~bluetooth-sig-listings-actor",
  datasheet_and_distributor_search: "xinghan~datasheetarchive-parts-actor",
};

const RAPIDAPI_ROUTES = {
  rapidapi_bom_part_lookup: {
    host: "hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com",
    path: "/v1/bom/part",
    params: (args) => ({ q: String(args.q), qty: String(args.qty ?? 100) }),
  },
  rapidapi_wireless_red_cra_audit: {
    host: "wireless-eu-red-en-18031-cra-compliance-api.p.rapidapi.com",
    path: "/v1/wireless/audit",
    params: (args) => ({ q: String(args.q) }),
  },
  rapidapi_semiconductor_pcn_notices: {
    host: "semiconductor-pcn-eol-security-advisory-api.p.rapidapi.com",
    path: "/v1/pcn/notices",
    params: (args) => ({ q: String(args.q) }),
  },
};

export const RESOURCES = [
  {
    uri: "hardware://catalog/endpoints",
    name: "Hardware Sourcing & Compliance Endpoint Catalog",
    description: "Structured summary of all 5 Apify Store Actors, 12 RapidAPI Hub REST APIs, and MCP remote URL.",
    mimeType: "application/json",
  },
];

export const PROMPTS = [
  {
    name: "bom_arbitrage_audit",
    description: "Audit a BOM for JLCPCB Basic/Extended fee savings, stock risk, multi-source price spread, and 3D CAD links.",
    arguments: [
      {
        name: "bom_list",
        description: "Comma-separated MPNs or CSV snippet (e.g. STM32F103C8T6:100, AMS1117-3.3:100).",
        required: true,
      },
    ],
  },
  {
    name: "pcb_prototype_quote_compare",
    description: "Compare prototype PCB fabrication quotes including DHL/FedEx shipping and lead time.",
    arguments: [
      { name: "specs", description: "Board dimensions, layers, and quantity (e.g. 4-layer 100x100mm qty 10 to US).", required: true },
    ],
  },
];

export function readResource(uri) {
  if (uri !== "hardware://catalog/endpoints") {
    return null;
  }
  const catalog = {
    server: SERVER_INFO,
    repository: "https://github.com/xinghan-a/awesome-hardware-sourcing-mcp",
    homepage: "https://xinghan-a.github.io/awesome-hardware-sourcing-mcp/",
    remoteMcpUrl:
      "https://mcp.apify.com/?tools=xinghan/bom-sourcing-aggregator-actor,xinghan/pcbshopper-quotes-actor,xinghan/easyeda-cad-parts-actor,xinghan/bluetooth-sig-listings-actor,xinghan/datasheetarchive-parts-actor",
    apifyActors: Object.entries(APIFY_ACTORS).map(([tool, id]) => ({
      tool,
      actor: id.replace("~", "/"),
      url: `https://apify.com/${id.replace("~", "/")}`,
    })),
    rapidApiTools: Object.entries(RAPIDAPI_ROUTES).map(([tool, cfg]) => ({
      tool,
      host: cfg.host,
      path: cfg.path,
    })),
  };
  return {
    contents: [
      {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(catalog, null, 2),
      },
    ],
  };
}

export function getPrompt(name, args = {}) {
  if (name === "bom_arbitrage_audit") {
    const bomList = String(args.bom_list || "STM32F103C8T6:100, AMS1117-3.3:100, NE555DR:500");
    return {
      description: "Run a 5-source BOM arbitrage, JLCPCB fee, and stock-risk audit.",
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Use bom_sourcing_audit on the following BOM (${bomList}). Summarize best unit price, spread %, supply risk flags, JLCPCB Basic/Preferred status (noting $3 Extended fees), PDF datasheet links, and EasyEDA 3D OBJ URLs in a concise markdown table.`,
          },
        },
      ],
    };
  }
  if (name === "pcb_prototype_quote_compare") {
    const specs = String(args.specs || "4-layer 100x100mm qty 10 shipped to US");
    return {
      description: "Compare PCB fabrication quotes across 16+ manufacturers.",
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Use pcb_fabrication_quotes for ${specs}. Return the top 5 options sorted by cheapest landed cost (board price + shipping + lead time + rating) in a markdown table.`,
          },
        },
      ],
    };
  }
  return null;
}

function truncateText(text, maxChars = 12000) {
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars)}\n... [truncated ${text.length - maxChars} chars]`;
}

function errorResult(message) {
  return {
    isError: true,
    content: [{ type: "text", text: message }],
  };
}

export async function executeTool(name, args = {}, env = process.env, fetchImpl = globalThis.fetch) {
  const safeArgs = args && typeof args === "object" && !Array.isArray(args) ? args : {};

  if (Object.hasOwn(APIFY_ACTORS, name)) {
    const token = String(env.APIFY_TOKEN || "").trim();
    if (!token) {
      return errorResult(
        `Missing APIFY_TOKEN environment variable required for "${name}". Create a token at https://console.apify.com/settings/integrations and export APIFY_TOKEN in your MCP client env.`,
      );
    }

    const { maxTotalChargeUsd, ...actorInput } = safeArgs;
    const url = new URL(`https://api.apify.com/v2/acts/${APIFY_ACTORS[name]}/run-sync-get-dataset-items`);
    if (typeof maxTotalChargeUsd === "number" && Number.isFinite(maxTotalChargeUsd) && maxTotalChargeUsd > 0) {
      url.searchParams.set("maxTotalChargeUsd", String(maxTotalChargeUsd));
    }

    const res = await fetchImpl(url.toString(), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(actorInput),
    });

    const bodyText = await res.text();
    if (!res.ok) {
      return errorResult(`Apify API HTTP ${res.status}: ${truncateText(bodyText, 1200)}`);
    }
    return {
      content: [{ type: "text", text: truncateText(bodyText) }],
    };
  }

  if (Object.hasOwn(RAPIDAPI_ROUTES, name)) {
    const apiKey = String(env.RAPIDAPI_KEY || "").trim();
    if (!apiKey) {
      return errorResult(
        `Missing RAPIDAPI_KEY environment variable required for "${name}". Subscribe to the free tier ($0/mo) on RapidAPI Hub and export RAPIDAPI_KEY in your MCP client env.`,
      );
    }

    const route = RAPIDAPI_ROUTES[name];
    if (!safeArgs.q || typeof safeArgs.q !== "string") {
      return errorResult(`Missing required string argument "q" for "${name}".`);
    }

    const url = new URL(`https://${route.host}${route.path}`);
    for (const [k, v] of Object.entries(route.params(safeArgs))) {
      url.searchParams.set(k, v);
    }

    const res = await fetchImpl(url.toString(), {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": apiKey,
        "X-RapidAPI-Host": route.host,
        Accept: "application/json",
      },
    });

    const bodyText = await res.text();
    if (!res.ok) {
      return errorResult(`RapidAPI HTTP ${res.status}: ${truncateText(bodyText, 1200)}`);
    }
    return {
      content: [{ type: "text", text: truncateText(bodyText) }],
    };
  }

  return errorResult(`Unknown tool: ${name}`);
}
