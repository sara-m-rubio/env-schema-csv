import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const required = (process.env.REQUIRED_KEYS ?? "").split(",").filter(Boolean);
const text = gunzipSync(readFileSync(process.argv[2])).toString("utf8");
const present = new Set(text.split("\n").map((l) => l.split("=")[0].trim()));
const rows = required.sort().map((k) => `${k},${present.has(k) ? "ok" : "missing"}`);
process.stdout.write("key,status\n" + rows.join("\n") + "\n");