import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
test("health, demo and simulate endpoints", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as { port: number }).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.deepEqual(health, { ok: true, agente: "ara1269", porta: 12690 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.equal(demo.items.length, 3);
    const post = await (await fetch(`http://127.0.0.1:${port}/api/simular`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ people: 2, monthly_cost_per_person: 1000, monthly_revenue_per_person: 2000, months: 3, turnover_pct: 0, hiring_cost: 0 }),
    })).json() as any;
    assert.equal(post.net_period, 6000);
  } finally { srv.close(); }
});
