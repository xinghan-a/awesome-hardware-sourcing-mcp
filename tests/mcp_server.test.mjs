import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { TOOLS, executeTool } from "../src/tools.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN_PATH = path.resolve(__dirname, "../bin/hardware-sourcing-mcp.mjs");

function createStdioClient(envOverrides = {}) {
  const child = spawn(process.execPath, [BIN_PATH], {
    stdio: ["pipe", "pipe", "pipe"],
    env: { ...process.env, APIFY_TOKEN: "", RAPIDAPI_KEY: "", ...envOverrides },
  });

  let buffer = "";
  const waiters = new Map();
  let stderr = "";

  child.stderr.on("data", (chunk) => {
    stderr += chunk.toString("utf8");
  });

  child.stdout.on("data", (chunk) => {
    buffer += chunk.toString("utf8");
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.trim()) continue;
      const msg = JSON.parse(line);
      if (msg.id !== undefined && waiters.has(msg.id)) {
        const resolve = waiters.get(msg.id);
        waiters.delete(msg.id);
        resolve(msg);
      }
    }
  });

  let nextId = 1;
  return {
    notify(method, params = {}) {
      child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", method, params })}\n`);
    },
    request(method, params = {}) {
      const id = nextId++;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          waiters.delete(id);
          reject(new Error(`Timeout waiting for ${method} (stderr=${stderr})`));
        }, 5000);
        waiters.set(id, (msg) => {
          clearTimeout(timer);
          resolve(msg);
        });
        child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
      });
    },
    async close() {
      child.stdin.end();
      await new Promise((resolve) => child.once("close", resolve));
      return stderr;
    },
  };
}

test("stdio server completes full MCP handshake and exposes 8 annotated tools", async () => {
  const client = createStdioClient();
  try {
    const init = await client.request("initialize", {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "test-client", version: "0.1.0" },
    });
    assert.equal(init.result.protocolVersion, "2025-03-26");
    assert.equal(init.result.serverInfo.name, "hardware-sourcing-mcp");
    assert.ok(init.result.capabilities.tools);
    assert.ok(init.result.capabilities.resources);
    assert.ok(init.result.capabilities.prompts);

    client.notify("notifications/initialized");

    const ping = await client.request("ping");
    assert.deepEqual(ping.result, {});

    const toolsResp = await client.request("tools/list");
    assert.equal(toolsResp.result.tools.length, 8);
    for (const tool of toolsResp.result.tools) {
      assert.equal(tool.annotations.readOnlyHint, true);
      assert.equal(tool.annotations.destructiveHint, false);
      assert.equal(tool.inputSchema.type, "object");
    }

    const resourcesResp = await client.request("resources/list");
    assert.equal(resourcesResp.result.resources.length, 1);

    const readResp = await client.request("resources/read", {
      uri: "hardware://catalog/endpoints",
    });
    const catalog = JSON.parse(readResp.result.contents[0].text);
    assert.equal(catalog.apifyActors.length, 5);
    assert.equal(catalog.rapidApiTools.length, 3);

    const promptsResp = await client.request("prompts/list");
    assert.equal(promptsResp.result.prompts.length, 2);

    const promptResp = await client.request("prompts/get", {
      name: "bom_arbitrage_audit",
      arguments: { bom_list: "RP2040:50" },
    });
    assert.match(promptResp.result.messages[0].content.text, /RP2040:50/);

    const missingTok = await client.request("tools/call", {
      name: "bom_sourcing_audit",
      arguments: { bomItems: [{ mpn: "STM32F103C8T6", quantity: 10 }] },
    });
    assert.equal(missingTok.result.isError, true);
    assert.match(missingTok.result.content[0].text, /APIFY_TOKEN/);

    const unknownTool = await client.request("tools/call", {
      name: "nonexistent_tool",
      arguments: {},
    });
    assert.equal(unknownTool.error.code, -32602);
  } finally {
    const stderr = await client.close();
    assert.equal(stderr, "");
  }
});

test("executeTool sends Apify Bearer header with no token in URL query string", async () => {
  let capturedUrl = "";
  let capturedInit = null;
  const mockFetch = async (url, init) => {
    capturedUrl = url;
    capturedInit = init;
    return {
      ok: true,
      status: 200,
      async text() {
        return JSON.stringify([{ mpn: "STM32F103C8T6", supplyRisk: "LOW_RISK" }]);
      },
    };
  };

  const res = await executeTool(
    "bom_sourcing_audit",
    {
      bomItems: [{ mpn: "STM32F103C8T6", quantity: 100 }],
      maxTotalChargeUsd: 0.25,
    },
    { APIFY_TOKEN: "secret_apify_test_tok" },
    mockFetch,
  );

  assert.equal(res.isError, undefined);
  assert.equal(
    capturedUrl,
    "https://api.apify.com/v2/acts/xinghan~bom-sourcing-aggregator-actor/run-sync-get-dataset-items?maxTotalChargeUsd=0.25",
  );
  assert.ok(!capturedUrl.includes("secret_apify_test_tok"));
  assert.equal(capturedInit.method, "POST");
  assert.equal(capturedInit.headers.Authorization, "Bearer secret_apify_test_tok");
  assert.deepEqual(JSON.parse(capturedInit.body), {
    bomItems: [{ mpn: "STM32F103C8T6", quantity: 100 }],
  });
  assert.match(res.content[0].text, /LOW_RISK/);
});

test("executeTool sends RapidAPI headers cleanly and surfaces HTTP errors without leaking keys", async () => {
  let capturedUrl = "";
  let capturedInit = null;
  const okFetch = async (url, init) => {
    capturedUrl = url;
    capturedInit = init;
    return {
      ok: true,
      status: 200,
      async text() {
        return JSON.stringify({ query: "STM32F407VGT6", offers: 5 });
      },
    };
  };

  const res = await executeTool(
    "rapidapi_bom_part_lookup",
    { q: "STM32F407VGT6", qty: 50 },
    { RAPIDAPI_KEY: "secret_rapid_key" },
    okFetch,
  );

  assert.equal(res.isError, undefined);
  assert.equal(
    capturedUrl,
    "https://hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com/v1/bom/part?q=STM32F407VGT6&qty=50",
  );
  assert.ok(!capturedUrl.includes("secret_rapid_key"));
  assert.equal(capturedInit.headers["X-RapidAPI-Key"], "secret_rapid_key");
  assert.equal(
    capturedInit.headers["X-RapidAPI-Host"],
    "hardware-bom-multi-distributor-sourcing-api.p.rapidapi.com",
  );

  const errFetch = async () => ({
    ok: false,
    status: 429,
    async text() {
      return "rate limit exceeded";
    },
  });
  const errRes = await executeTool(
    "rapidapi_wireless_red_cra_audit",
    { q: "ESP32-S3" },
    { RAPIDAPI_KEY: "secret_rapid_key" },
    errFetch,
  );
  assert.equal(errRes.isError, true);
  assert.match(errRes.content[0].text, /429/);
  assert.ok(!errRes.content[0].text.includes("secret_rapid_key"));
});

test("TOOLS catalog has unique names", () => {
  const names = TOOLS.map((t) => t.name);
  assert.equal(new Set(names).size, names.length);
  assert.equal(names.length, 8);
});
