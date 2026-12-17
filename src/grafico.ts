import { REFERENCE, simulate } from "./core.ts";
export function graficoSVG(): string {
  const rows = REFERENCE.map((r) => ({ label: r.label, v: simulate(r.scenario).monthly_margin }));
  const max = Math.max(...rows.map((r) => r.v), 1);
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="360" viewBox="0 0 880 360">\n`;
  out += `<rect width="880" height="360" fill="#1c0d0a"/>\n`;
  out += `<text x="40" y="48" font-family="sans-serif" font-size="26" fill="#f1f5f9">ARA 1269 — monthly margin by scenario</text>\n`;
  rows.forEach((r, i) => {
    const y = 92 + i * 78; const w = Math.round((500 * r.v) / max);
    out += `<text x="40" y="${y + 22}" font-family="sans-serif" font-size="18" fill="#cbd5e1">${r.label}</text>\n`;
    out += `<rect x="240" y="${y}" width="${w}" height="30" rx="15" fill="#fa8072"/>\n`;
    out += `<text x="${252 + w}" y="${y + 22}" font-family="sans-serif" font-size="18" fill="#f1f5f9">${Math.round(r.v).toLocaleString("en-US")}</text>\n`;
  });
  return out + "</svg>\n";
}
