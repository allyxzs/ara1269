import { createServer } from "node:http";
import { simulate, demoPayload, type Scenario } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export const PORTA = 12690;
export function criarServidor() {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (url === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" }); res.end(PAGINA);
    } else if (url === "/api/health") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, agente: "ara1269", porta: PORTA }));
    } else if (url === "/api/demo") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(demoPayload()));
    } else if (url === "/api/simular" && req.method === "POST") {
      let body = ""; req.on("data", (c) => (body += c));
      req.on("end", () => {
        try {
          res.writeHead(200, { "content-type": "application/json" });
          res.end(JSON.stringify(simulate(JSON.parse(body) as Scenario)));
        } catch (e) {
          res.writeHead(400, { "content-type": "application/json" });
          res.end(JSON.stringify({ error: String(e) }));
        }
      });
    } else { res.writeHead(404); res.end("not found"); }
  });
}
