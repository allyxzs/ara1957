import { readFileSync, writeFileSync } from "node:fs";
import { demoJSON, runJSON } from "./core.ts";
import { graficoSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";

const raw = process.argv.slice(2);
const args: string[] = [];
for (let i = 0; i < raw.length; i++) {
  if (raw[i] === "--lang") {
    if (!["en", "pt", "es"].includes(raw[i + 1])) {
      console.error("error: --lang must be en|pt|es");
      process.exit(2);
    }
    i++;
  } else args.push(raw[i]);
}
const cmd = args[0] || "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1957 1.0.0");
  else if (cmd === "demo") console.log(demoJSON());
  else if (cmd === "allergens") {
    if (!args[1]) { console.error("usage: ara1957 allergens <file.json>"); process.exit(2); }
    console.log(runJSON(readFileSync(args[1], "utf8")));
  } else if (cmd === "grafico") {
    const path = args[1] || "assets/grafico.svg";
    writeFileSync(path, graficoSVG());
    console.log(path);
  } else if (cmd === "serve") serve();
  else {
    console.error("usage: ara1957 demo|allergens <file.json>|grafico [path]|serve|--version [--lang en|pt|es]");
    process.exit(2);
  }
} catch (e) {
  console.error("error:", (e as Error).message);
  process.exit(1);
}
