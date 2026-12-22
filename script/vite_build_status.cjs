const fs = require("fs");
const path = require("path");

const logPath = process.argv[2] || "tv-build.log";
let started = false;
let finished = false;

try {
  const raw = fs.readFileSync(logPath, "utf8");
  const lines = raw.split(/\r?\n|\r/).filter(Boolean);
  const lastFew = lines.slice(-6).join("\n");
  const hasSuccess = lines.some(l => /^\u001b.*\u001b.*✓ built in/.test(l) || /✓ built in/.test(l));
  const hasError = lines.some(l => /error/i.test(l) || /Error:/.test(l));
  const builtRow = lines.find(l => /^dist\/index\.html/.test(l));

  console.log("Log file:", logPath);
  console.log("Lines read:", lines.length);
  console.log("Last lines:");
  console.log(lastFew);
  console.log("Has success marker (✓ built in):", hasSuccess);
  console.log("Has error marker:", hasError);
  console.log("Built CSS row present:", !!builtRow);
  if (builtRow) console.log("Built row:", builtRow);
} catch (e) {
  console.log("Log file not ready:", logPath, e.code || e.message);
  process.exit(1);
}
