import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";
const KEYS = ["k_title", "k_sub", "k_hero", "k_kpi1", "k_kpi2", "k_kpi3", "k_s1", "k_s2", "k_s3", "k_s4", "k_scen", "k_ok", "k_err", "k_note", "k_margin"];
test("page is trilingual with equivalent keys", () => {
  for (const k of KEYS) assert.equal(PAGINA.split(k + ":").length - 1, 3, k);
  for (const frag of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1269-lang"])
    assert.ok(PAGINA.includes(frag), frag);
});
test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const raw = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"])
      assert.ok(raw.includes(link), f + " missing " + link);
  }
});
