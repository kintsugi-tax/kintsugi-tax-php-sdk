#!/usr/bin/env node
/**
 * Fail if generated output.yaml drifts from the documented public surfaces.
 *
 * Allowlists are vendored from developer-docs (authoritative):
 *   openapi/customer-endpoints.json
 *   openapi/tenanted-endpoints.json
 * Partner-only Tenanted operations are excluded with the same rule as
 * developer-docs/lib/partner-surface.mjs.
 *
 * Usage:
 *   node scripts/check-output-surface.mjs
 *   node scripts/check-output-surface.mjs --output output.yaml --workflow .speakeasy/workflow.yaml
 */

import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { isPartnerSurface } from "./allowlists/partner-surface.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TENANTED_FEED_RE =
  /https:\/\/docs\.trykintsugi\.com\/reference\/tenanted-\d{4}-\d{2}-\d{2}\.json/;
const FORBIDDEN_TENANTED_FEED = "https://api-doc.trykintsugi.com/tenanted/openapi.json";
const CUSTOMER_FEED = "https://api-doc.trykintsugi.com/openapi.json";

function parseArgs(argv) {
  const opts = {
    output: join(ROOT, "output.yaml"),
    workflow: join(ROOT, ".speakeasy/workflow.yaml"),
    customerAllowlist: join(ROOT, "scripts/allowlists/customer-endpoints.json"),
    tenantedAllowlist: join(ROOT, "scripts/allowlists/tenanted-endpoints.json"),
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = argv[i + 1];
    if (arg === "--output" && next) {
      opts.output = resolve(next);
      i += 1;
    } else if (arg === "--workflow" && next) {
      opts.workflow = resolve(next);
      i += 1;
    } else if (arg === "--customer-allowlist" && next) {
      opts.customerAllowlist = resolve(next);
      i += 1;
    } else if (arg === "--tenanted-allowlist" && next) {
      opts.tenantedAllowlist = resolve(next);
      i += 1;
    } else if (arg === "--help" || arg === "-h") {
      console.log("Usage: node scripts/check-output-surface.mjs [--output output.yaml] [--workflow .speakeasy/workflow.yaml]");
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }
  return opts;
}

function opKey(method, path) {
  return `${method.toLowerCase()} ${path}`;
}

function loadAllowlist(file) {
  const data = JSON.parse(readFileSync(file, "utf8"));
  if (!Array.isArray(data)) {
    throw new Error(`${file} must be a JSON array of { method, path }`);
  }
  return data.map((entry) => ({
    method: String(entry.method).toLowerCase(),
    path: String(entry.path),
  }));
}

function unquote(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

/**
 * Extract operations from a Speakeasy-written OpenAPI YAML document.
 * Relies on the stable indentation Speakeasy emits for output.yaml.
 */
function parseOutputOperations(yamlText) {
  const lines = yamlText.split(/\r?\n/);
  const operations = [];
  let inPaths = false;
  let currentPath = null;
  let current = null;

  const flush = () => {
    if (current) operations.push(current);
    current = null;
  };

  for (const line of lines) {
    if (!inPaths) {
      if (/^paths:\s*$/.test(line)) inPaths = true;
      continue;
    }
    if (/^[A-Za-z0-9]/.test(line)) break;

    const pathMatch = line.match(/^  ("[^"]+"|'[^']+'|\/[^:]+):\s*$/);
    if (pathMatch) {
      flush();
      currentPath = unquote(pathMatch[1]);
      continue;
    }

    const methodMatch = line.match(/^    (get|put|post|delete|patch|head|options|trace):\s*$/);
    if (methodMatch && currentPath) {
      flush();
      current = { method: methodMatch[1], path: currentPath, tags: [] };
      continue;
    }

    if (!current) continue;

    if (/^      tags:\s*$/.test(line)) {
      current._inTags = true;
      continue;
    }
    if (current._inTags) {
      const tagMatch = line.match(/^        - (.+)\s*$/);
      if (tagMatch) {
        current.tags.push(unquote(tagMatch[1]));
        continue;
      }
      current._inTags = false;
    }
  }
  flush();
  return operations.map(({ method, path, tags }) => ({ method, path, tags }));
}

function workflowIncludesTenanted(workflowText) {
  return (
    workflowText.includes(FORBIDDEN_TENANTED_FEED) ||
    TENANTED_FEED_RE.test(workflowText) ||
    /modelNamespace:\s*tenanted\b/.test(workflowText)
  );
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const workflowText = readFileSync(opts.workflow, "utf8");
  const outputText = readFileSync(opts.output, "utf8");
  const customerAllowlist = loadAllowlist(opts.customerAllowlist);
  const tenantedAllowlist = loadAllowlist(opts.tenantedAllowlist);
  const generated = parseOutputOperations(outputText);

  if (generated.length === 0) {
    console.error(`No operations found in ${opts.output}`);
    process.exit(1);
  }

  const generatedByKey = new Map(generated.map((op) => [opKey(op.method, op.path), op]));
  const customerKeys = new Set(customerAllowlist.map((entry) => opKey(entry.method, entry.path)));

  const publicTenanted = [];
  for (const entry of tenantedAllowlist) {
    const generatedOp = generatedByKey.get(opKey(entry.method, entry.path));
    const tags = generatedOp?.tags ?? [];
    if (isPartnerSurface({ path: entry.path, tags })) continue;
    publicTenanted.push(entry);
  }
  const tenantedKeys = new Set(publicTenanted.map((entry) => opKey(entry.method, entry.path)));
  const allowed = new Set([...customerKeys, ...tenantedKeys]);

  const tenantedRequired =
    workflowIncludesTenanted(workflowText) || generated.some((op) => !op.path.startsWith("/v1"));

  const extras = [];
  const partnerOps = [];
  for (const op of generated) {
    const key = opKey(op.method, op.path);
    if (isPartnerSurface({ path: op.path, tags: op.tags })) {
      partnerOps.push(key);
    }
    if (!allowed.has(key)) extras.push(key);
  }

  const missingCustomer = [...customerKeys].filter((key) => !generatedByKey.has(key)).sort();
  const missingTenanted = tenantedRequired
    ? [...tenantedKeys].filter((key) => !generatedByKey.has(key)).sort()
    : [];

  const v1Count = generated.filter((op) => op.path.startsWith("/v1")).length;
  const tenantedCount = generated.filter((op) => !op.path.startsWith("/v1")).length;

  console.log(`output: ${opts.output}`);
  console.log(`generated operations: ${generated.length} (${v1Count} v1, ${tenantedCount} tenanted)`);
  console.log(`documented customer operations: ${customerKeys.size}`);
  console.log(`documented public tenanted operations: ${tenantedKeys.size}`);
  console.log(`tenanted surface required: ${tenantedRequired ? "yes" : "no"}`);
  if (workflowText.includes(CUSTOMER_FEED)) {
    console.log(`customer feed: ${CUSTOMER_FEED}`);
  }

  const failures = [];
  if (partnerOps.length) {
    failures.push(`partner/portfolio/white-label operations present:\n  - ${partnerOps.sort().join("\n  - ")}`);
  }
  if (extras.length) {
    failures.push(`operations not in the documented public surfaces:\n  - ${extras.sort().join("\n  - ")}`);
  }
  if (missingCustomer.length) {
    failures.push(`documented customer operations missing:\n  - ${missingCustomer.join("\n  - ")}`);
  }
  if (missingTenanted.length) {
    failures.push(`documented public Tenanted operations missing:\n  - ${missingTenanted.join("\n  - ")}`);
  }

  if (failures.length) {
    console.error("\nSDK surface check failed:");
    for (const failure of failures) console.error(`\n${failure}`);
    process.exit(1);
  }

  console.log("SDK surface check passed.");
}

main();
