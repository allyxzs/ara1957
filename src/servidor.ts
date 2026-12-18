import { createServer } from "node:http";
import { demoJSON, runJSON } from "./core.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA = 19570;

export function healthJSON(): string {
  return `{"ok":true,"agente":"ara1957","porta":19570}`;
}

export function handle(method: string, path: string, body: string): [number, string, string] {
  if (method === "GET" && path === "/") return [200, "text/html; charset=utf-8", PAGINA];
  if (method === "GET" && path === "/api/health") return [200, "application/json", healthJSON()];
  if (method === "GET" && path === "/api/demo") return [200, "application/json", demoJSON()];
  if (method === "POST" && path === "/api/allergens") {
    try {
      return [200, "application/json", runJSON(body)];
    } catch (e) {
      return [400, "application/json", JSON.stringify({ error: (e as Error).message })];
    }
  }
  return [404, "application/json", `{"error":"not found"}`];
}

export function serve(): void {
  const server = createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on("data", (c) => chunks.push(c as Buffer));
    req.on("end", () => {
      const path = (req.url || "/").split("?")[0];
      const [status, ctype, payload] = handle(req.method || "GET", path, Buffer.concat(chunks).toString());
      res.writeHead(status, { "Content-Type": ctype });
      res.end(payload);
    });
  });
  server.listen(PORTA, "127.0.0.1", () => {
    console.log(`ara1957 at http://127.0.0.1:${PORTA}`);
  });
}
