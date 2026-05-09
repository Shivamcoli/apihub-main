import { createRequire } from "module";
import dns from "dns";

// Use Google DNS to resolve MongoDB Atlas hostnames
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const require = createRequire(import.meta.url);
const bufferModule = require("buffer");

if (typeof bufferModule.SlowBuffer === "undefined") {
  bufferModule.SlowBuffer = Buffer;
}

if (!Buffer.prototype.equal && typeof Buffer.prototype.equals === "function") {
  Buffer.prototype.equal = Buffer.prototype.equals;
}

if (typeof globalThis.SlowBuffer === "undefined") {
  globalThis.SlowBuffer = Buffer;
}

await import("./index.js");
