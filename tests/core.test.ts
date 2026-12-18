import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demoInput, plan, runJSON } from "../src/core.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo summary", () => {
  const r = plan(demoInput());
  assert.equal(r.dishes, 6);
  assert.equal(r.allergens_count, 7);
  assert.equal(r.risk_pairs, 2);
  assert.equal(r.unlabeled, 1);
});

test("allergen index and labels", () => {
  const r = plan(demoInput());
  assert.deepEqual(r.allergen_index["milk"], ["Pesto pasta", "Shrimp risotto"]);
  assert.deepEqual(r.allergen_index["soy"], ["Peanut slaw", "Egg fried rice"]);
  assert.equal(r.labels[3].label, "Garden salad — no listed allergens");
  assert.ok(r.checklist.some((c) => c.includes("Label missing for: Peanut slaw")));
});

test("risk pairs are shared stations with different allergens", () => {
  const r = plan(demoInput());
  assert.deepEqual(r.risks.map((x) => x.station), ["cold", "saute"]);
  const calm = plan({ dishes: [
    { name: "A", allergens: ["milk"], station: "x", label: true },
    { name: "B", allergens: ["milk"], station: "x", label: true },
  ]});
  assert.equal(calm.risk_pairs, 0);
});

test("validation errors", () => {
  assert.throws(() => runJSON(`{"dishes":[]}`));
  assert.throws(() => runJSON(`{"dishes":[{"allergens":[]}]}`));
  assert.throws(() => runJSON(`not json`));
});

test("example file", () => {
  const out = runJSON(readFileSync("exemplo/allergens.json", "utf8"));
  assert.ok(out.includes('"allergens_count": 7'));
});

test("grafico deterministic", () => {
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("<svg") && graficoSVG().includes("tree nut"));
});
