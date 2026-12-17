// ARA 1269 Team Simulator — staffing scenario simulation, zero dependencies.
export interface Scenario {
  people: number; monthly_cost_per_person: number; monthly_revenue_per_person: number;
  months: number; turnover_pct: number; hiring_cost: number;
}
export interface Result {
  monthly_cost: number; monthly_revenue: number; monthly_margin: number;
  margin_pct: number; replacement_cost: number; net_period: number;
  break_even_revenue_per_person: number; viable: boolean;
}
const r2 = (v: number): number => Math.round(v * 100) / 100;
export function simulate(s: Scenario): Result {
  if (!(s.people > 0) || !(s.months > 0) || s.monthly_cost_per_person < 0 ||
      s.monthly_revenue_per_person < 0 || s.turnover_pct < 0 || s.turnover_pct > 100 ||
      s.hiring_cost < 0) throw new Error("invalid scenario");
  const monthly_cost = s.people * s.monthly_cost_per_person;
  const monthly_revenue = s.people * s.monthly_revenue_per_person;
  const monthly_margin = monthly_revenue - monthly_cost;
  const replacement_cost = s.people * (s.turnover_pct / 100) * s.hiring_cost;
  const net_period = monthly_margin * s.months - replacement_cost;
  const break_even = s.monthly_cost_per_person + replacement_cost / (s.people * s.months);
  return { monthly_cost: r2(monthly_cost), monthly_revenue: r2(monthly_revenue),
    monthly_margin: r2(monthly_margin),
    margin_pct: monthly_revenue > 0 ? r2((monthly_margin / monthly_revenue) * 100) : 0,
    replacement_cost: r2(replacement_cost), net_period: r2(net_period),
    break_even_revenue_per_person: r2(break_even), viable: net_period > 0 };
}
export const DEMO: Scenario = { people: 12, monthly_cost_per_person: 5200,
  monthly_revenue_per_person: 7500, months: 6, turnover_pct: 10, hiring_cost: 8000 };
export const REFERENCE: Array<{ label: string; scenario: Scenario }> = [
  { label: "Conservative", scenario: { people: 8, monthly_cost_per_person: 5200, monthly_revenue_per_person: 6800, months: 6, turnover_pct: 10, hiring_cost: 8000 } },
  { label: "Base", scenario: DEMO },
  { label: "Growth", scenario: { people: 18, monthly_cost_per_person: 5400, monthly_revenue_per_person: 8200, months: 6, turnover_pct: 12, hiring_cost: 8000 } },
];
export function demoPayload(): object {
  const d = simulate(DEMO);
  const fmt = (v: number): string => Math.round(v).toLocaleString("en-US");
  return { kpis: [fmt(d.monthly_margin), fmt(d.net_period), fmt(d.break_even_revenue_per_person)],
    items: REFERENCE.map((r) => { const x = simulate(r.scenario);
      return { label: r.label, value: x.monthly_margin, pct: x.margin_pct }; }),
    summary: d };
}
