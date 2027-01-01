/**
 * RapidAPI Hub quickstart (Node.js 18+ native fetch) for:
 *  1. Hardware BOM & Multi-Distributor Sourcing API
 *  2. Wireless EU RED EN 18031 & CRA Compliance API
 *  3. PCB Fabrication Instant Quotes Comparator API
 *
 * Usage:
 *   export RAPIDAPI_KEY="your-rapidapi-key"
 *   node examples/rapidapi_quickstart.mjs
 */

import { fileURLToPath } from "node:url";

export const RAPIDAPI_HOSTS = {
  bom: "hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com",
  wireless: "wireless-eu-red-en-18031-cra-compliance-api.p.rapidapi.com",
  pcb: "pcb-fabrication-instant-quotes-comparator-api.p.rapidapi.com",
};

/**
 * Perform a GET request against a RapidAPI endpoint using process.env.RAPIDAPI_KEY.
 * @param {string} host
 * @param {string} path
 * @param {Record<string, string | number>} params
 * @returns {Promise<unknown>}
 */
export async function rapidapiGet(host, path, params = {}) {
  const apiKey = (process.env.RAPIDAPI_KEY || "").trim();
  if (!apiKey) {
    throw new Error("Missing RAPIDAPI_KEY environment variable.");
  }

  const url = new URL(`https://${host}${path}`);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "X-RapidAPI-Key": apiKey,
      "X-RapidAPI-Host": host,
    },
    signal: AbortSignal.timeout(25000),
  });

  const text = await response.text();
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${host}${path}: ${text.slice(0, 300)}`);
  }

  return JSON.parse(text);
}

export async function fetchBomPart(q = "STM32F407VGT6", qty = 100) {
  return rapidapiGet(RAPIDAPI_HOSTS.bom, "/v1/bom/part", { q, qty });
}

export async function fetchWirelessAudit(target = "ESP32-S3", maxCves = 5) {
  return rapidapiGet(RAPIDAPI_HOSTS.wireless, "/v1/wireless/audit", { target, maxCves });
}

export async function fetchPcbQuotes({
  layers = 4,
  width = 72,
  height = 46,
  quantity = 5,
} = {}) {
  return rapidapiGet(RAPIDAPI_HOSTS.pcb, "/v1/pcb/quotes", {
    layers,
    width,
    height,
    quantity,
  });
}

async function main() {
  const tasks = [
    ["BOM Part Lookup", () => fetchBomPart("STM32F407VGT6", 100)],
    ["Wireless RED/CRA Audit", () => fetchWirelessAudit("ESP32-S3", 5)],
    ["PCB Instant Quotes", () => fetchPcbQuotes({ layers: 4, width: 72, height: 46, quantity: 5 })],
  ];

  for (const [label, run] of tasks) {
    console.log(`=== ${label} ===`);
    try {
      const data = await run();
      const preview = JSON.stringify(data, null, 2);
      console.log(preview.length > 1200 ? `${preview.slice(0, 1200)}\n... (truncated)` : preview);
    } catch (err) {
      console.error(`Error: ${err.message}`);
      if (err.message.includes("RAPIDAPI_KEY")) {
        process.exitCode = 1;
        return;
      }
    }
    console.log("");
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main();
}
