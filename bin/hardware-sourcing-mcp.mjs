#!/usr/bin/env node
import readline from "node:readline";
import {
  PROMPTS,
  RESOURCES,
  SERVER_INFO,
  TOOLS,
  executeTool,
  getPrompt,
  readResource,
} from "../src/tools.mjs";

const SUPPORTED_PROTOCOLS = new Set(["2024-11-05", "2025-03-26", "2025-06-18"]);
const DEFAULT_PROTOCOL = "2025-03-26";

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function sendResult(id, result) {
  send({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message, data) {
  const err = data === undefined ? { code, message } : { code, message, data };
  send({ jsonrpc: "2.0", id, error: err });
}

async function handleRequest(req) {
  if (!req || typeof req !== "object" || req.jsonrpc !== "2.0" || typeof req.method !== "string") {
    if (req && req.id !== undefined) {
      sendError(req.id, -32600, "Invalid Request");
    }
    return;
  }

  const isNotification = req.id === undefined || req.id === null;
  const { id, method, params = {} } = req;

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return;
  }

  try {
    switch (method) {
      case "initialize": {
        const requested = typeof params.protocolVersion === "string" ? params.protocolVersion : DEFAULT_PROTOCOL;
        const protocolVersion = SUPPORTED_PROTOCOLS.has(requested) ? requested : DEFAULT_PROTOCOL;
        sendResult(id, {
          protocolVersion,
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
            prompts: { listChanged: false },
          },
          serverInfo: SERVER_INFO,
        });
        return;
      }

      case "ping": {
        if (!isNotification) sendResult(id, {});
        return;
      }

      case "tools/list": {
        sendResult(id, { tools: TOOLS });
        return;
      }

      case "tools/call": {
        const toolName = params?.name;
        if (typeof toolName !== "string" || !TOOLS.some((t) => t.name === toolName)) {
          sendError(id, -32602, `Unknown tool: ${String(toolName)}`);
          return;
        }
        const toolResult = await executeTool(toolName, params?.arguments);
        sendResult(id, toolResult);
        return;
      }

      case "resources/list": {
        sendResult(id, { resources: RESOURCES });
        return;
      }

      case "resources/read": {
        const uri = params?.uri;
        const res = typeof uri === "string" ? readResource(uri) : null;
        if (!res) {
          sendError(id, -32002, `Resource not found: ${String(uri)}`);
          return;
        }
        sendResult(id, res);
        return;
      }

      case "prompts/list": {
        sendResult(id, { prompts: PROMPTS });
        return;
      }

      case "prompts/get": {
        const promptName = params?.name;
        const prompt = typeof promptName === "string" ? getPrompt(promptName, params?.arguments) : null;
        if (!prompt) {
          sendError(id, -32602, `Prompt not found: ${String(promptName)}`);
          return;
        }
        sendResult(id, prompt);
        return;
      }

      default: {
        if (!isNotification) {
          sendError(id, -32601, `Method not found: ${method}`);
        }
      }
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`[hardware-sourcing-mcp] error in ${method}: ${message}\n`);
    if (!isNotification) {
      sendError(id, -32603, "Internal error", { message });
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

const pending = new Set();

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    sendError(null, -32700, "Parse error");
    return;
  }
  const job = handleRequest(parsed).finally(() => pending.delete(job));
  pending.add(job);
});

rl.on("close", async () => {
  if (pending.size > 0) {
    await Promise.allSettled([...pending]);
  }
});
