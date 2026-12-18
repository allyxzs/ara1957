import { demoBars } from "./core.ts";

// Deterministic SVG chart generated from the demo data.
export function graficoSVG(): string {
  const bars = demoBars();
  const max = Math.max(1, ...bars.map((b) => b[1]));
  const h = 90 + bars.length * 54;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" font-family="sans-serif">\n`;
  s += `<rect width="760" height="${h}" fill="#0b0f17"/>\n`;
  s += `<text x="36" y="44" font-size="24" font-weight="bold" fill="#e8edf5">ara1957 · Allergen Kitchen Planner</text>\n`;
  bars.forEach(([label, value, unit], i) => {
    const y = 76 + i * 54;
    const wdt = Math.max(2, (value / max) * 430);
    s += `<text x="36" y="${y}" font-size="15" fill="#9fb0c7">${label}</text>\n`;
    s += `<rect x="36" y="${y + 8}" width="${wdt.toFixed(1)}" height="20" rx="10" fill="#facc15"/>\n`;
    s += `<text x="${(48 + wdt).toFixed(1)}" y="${y + 24}" font-size="15" font-weight="bold" fill="#e8edf5">${value} ${unit}</text>\n`;
  });
  s += "</svg>\n";
  return s;
}
