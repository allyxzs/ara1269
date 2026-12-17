import { readFileSync } from "node:fs";
import { DEMO, simulate, type Scenario } from "./core.ts";
import { graficoSVG } from "./grafico.ts";
import { criarServidor, PORTA } from "./servidor.ts";
const args = process.argv.slice(2);
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 && ["pt", "es"].includes(args[langIdx + 1]) ? args[langIdx + 1] : "en";
const titles: Record<string, string> = { en: "Team Simulator", pt: "Simulador de Equipes", es: "Simulador de Equipos" };
const fmt = (v: number): string => Math.round(v).toLocaleString("en-US");
function print(s: Scenario): void {
  const r = simulate(s);
  console.log(`ARA 1269 — ${titles[lang]} (demo, 2026-12-17)`);
  console.log(`- ${s.people} people · ${s.months} months · cost ${fmt(r.monthly_cost)}/month · revenue ${fmt(r.monthly_revenue)}/month`);
  console.log(`- margin ${fmt(r.monthly_margin)}/month (${r.margin_pct}%) · replacement ${fmt(r.replacement_cost)}`);
  console.log(`net ${fmt(r.net_period)} for the period · break-even ${fmt(r.break_even_revenue_per_person)}/person · viable=${r.viable}`);
}
const cmd = args[0] ?? "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1269 1.0.0");
else if (cmd === "demo") print(DEMO);
else if (cmd === "simular") {
  if (!args[1]) { console.error("usage: ara1269 simular exemplo/cenario.json"); process.exit(2); }
  print(JSON.parse(readFileSync(args[1], "utf-8")) as Scenario);
} else if (cmd === "grafico") process.stdout.write(graficoSVG());
else if (cmd === "serve") {
  criarServidor().listen(PORTA, "127.0.0.1", () => console.log(`ARA 1269 on http://127.0.0.1:${PORTA}`));
} else {
  console.error("commands: demo | simular <file> | grafico | serve | --version [--lang en|pt|es]");
  process.exit(2);
}
