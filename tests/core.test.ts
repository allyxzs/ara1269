import { test } from "node:test";
import assert from "node:assert/strict";
import { DEMO, simulate, demoPayload } from "../src/core.ts";
import { graficoSVG } from "../src/grafico.ts";
test("demo scenario numbers", () => {
  const r = simulate(DEMO);
  assert.equal(r.monthly_margin, 27600); assert.equal(r.replacement_cost, 9600);
  assert.equal(r.net_period, 156000); assert.equal(r.break_even_revenue_per_person, 5333.33);
  assert.equal(r.viable, true);
});
test("loss scenario is not viable", () => {
  const r = simulate({ ...DEMO, monthly_revenue_per_person: 4000 });
  assert.ok(r.monthly_margin < 0 && !r.viable);
});
test("invalid scenario throws", () => {
  assert.throws(() => simulate({ ...DEMO, people: 0 }));
  assert.throws(() => simulate({ ...DEMO, turnover_pct: 101 }));
});
test("demo payload and grafico deterministic", () => {
  const p = demoPayload() as { items: unknown[] };
  assert.equal(p.items.length, 3);
  assert.equal(graficoSVG(), graficoSVG()); assert.match(graficoSVG(), /Growth/);
});
