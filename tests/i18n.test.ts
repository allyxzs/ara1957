import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

test("page is trilingual with disclaimer", () => {
  for (const needle of [
    "Allergen Kitchen Planner", "Planejador de Alérgenos da Cozinha",
    "Planificador de Alérgenos de Cocina",
    'data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
    "localStorage", "ara1957-lang", "documentElement.lang",
    "does NOT replace official allergen regulations",
    "NÃO substitui normas oficiais de alérgenos",
    "NO sustituye las normas oficiales de alérgenos",
  ]) assert.ok(PAGINA.includes(needle), `missing ${needle}`);
});

test("same i18n keys in en/pt/es", () => {
  for (const key of ["title", "slogan", "inputLabel", "run", "resultLabel", "disclaimer", "footer", "stat1", "stat4"]) {
    assert.equal(PAGINA.split(`"${key}":`).length - 1, 3, key);
  }
});

test("readmes exist and link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const s = readFileSync(f, "utf8");
    assert.ok(s.includes("README.pt-BR.md") && s.includes("README.es.md"), f);
    assert.ok(s.includes("assets/demo.gif"), f);
  }
});
