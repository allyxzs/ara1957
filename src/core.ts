// Allergen kitchen planner: index, shared-station risks, labels, checklist.
// Planning aid only; it does not replace official allergen regulations,
// labelling law or professional guidance (see README limits).

export interface Dish {
  name: string;
  allergens: string[];
  station: string;
  label?: boolean;
}

export interface Input { dishes: Dish[] }

export function demoInput(): Input {
  return {
    dishes: [
      { name: "Pesto pasta", allergens: ["milk", "tree nut"], station: "pasta", label: true },
      { name: "Shrimp risotto", allergens: ["crustacean", "milk"], station: "saute", label: true },
      { name: "Peanut slaw", allergens: ["peanut", "soy"], station: "cold", label: false },
      { name: "Garden salad", allergens: [], station: "cold", label: true },
      { name: "Wheat bread", allergens: ["wheat"], station: "bakery", label: true },
      { name: "Egg fried rice", allergens: ["egg", "soy"], station: "saute", label: true },
    ],
  };
}

const RISK_NOTE =
  "shared station with different allergens: clean, separate utensils, prepare the allergen-free dish first";

export function plan(input: Input) {
  if (!input || !Array.isArray(input.dishes) || input.dishes.length === 0) {
    throw new Error("dishes must be a non-empty array");
  }
  const dishes = input.dishes.map((d) => {
    if (!d.name) throw new Error("dish missing name");
    if (!Array.isArray(d.allergens)) throw new Error(`${d.name} allergens must be an array`);
    return {
      name: d.name,
      allergens: [...new Set(d.allergens.map((a) => String(a).trim().toLowerCase()).filter(Boolean))],
      station: d.station || "unspecified",
      label: d.label === true,
    };
  });

  const index: Record<string, string[]> = {};
  for (const d of dishes) {
    for (const a of d.allergens) (index[a] ||= []).push(d.name);
  }
  const allergenIndex: Record<string, string[]> = {};
  for (const a of Object.keys(index).sort()) allergenIndex[a] = index[a];

  const risks: { station: string; dishes: string[]; note: string }[] = [];
  for (let i = 0; i < dishes.length; i++) {
    for (let j = i + 1; j < dishes.length; j++) {
      const a = dishes[i], b = dishes[j];
      if (a.station !== b.station) continue;
      const setA = new Set(a.allergens), setB = new Set(b.allergens);
      const differ =
        a.allergens.some((x) => !setB.has(x)) || b.allergens.some((x) => !setA.has(x));
      if (differ) risks.push({ station: a.station, dishes: [a.name, b.name], note: RISK_NOTE });
    }
  }
  risks.sort((x, y) => x.station.localeCompare(y.station));

  const labels = dishes.map((d) => ({
    dish: d.name,
    label: d.allergens.length
      ? `${d.name} — contains: ${d.allergens.join(", ")}`
      : `${d.name} — no listed allergens`,
  }));

  const unlabeled = dishes.filter((d) => !d.label);
  const checklist = [
    "Print a label for every dish, including 'no listed allergens' ones",
    ...unlabeled.map((d) => `Label missing for: ${d.name}`),
    "Separate boards, tongs and pans per allergen group",
    "Wash hands and change gloves between allergen groups",
    "Store allergen ingredients sealed and below allergen-free ones",
  ];

  return {
    dishes: dishes.length,
    allergens_count: Object.keys(allergenIndex).length,
    risk_pairs: risks.length,
    unlabeled: unlabeled.length,
    allergen_index: allergenIndex,
    labels,
    risks,
    checklist,
  };
}

export function runJSON(src: string): string {
  let input: Input;
  try {
    input = JSON.parse(src);
  } catch {
    throw new Error("invalid JSON");
  }
  return JSON.stringify(plan(input), null, 2);
}

export function demoJSON(): string {
  return JSON.stringify(plan(demoInput()), null, 2);
}

export function demoBars(): [string, number, string][] {
  const r = plan(demoInput());
  return Object.entries(r.allergen_index).map(([a, ds]) => [a, ds.length, "dishes"]);
}
