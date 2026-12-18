import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { handle, healthJSON } from "../src/servidor.ts";

test("health", () => {
  assert.equal(healthJSON(), `{"ok":true,"agente":"ara1957","porta":19570}`);
});

test("demo and post", () => {
  const [code, , body] = handle("GET", "/api/demo", "");
  assert.equal(code, 200);
  assert.ok(body.includes("allergen_index"));
  const [code2] = handle("POST", "/api/allergens", readFileSync("exemplo/allergens.json", "utf8"));
  assert.equal(code2, 200);
  const [code3] = handle("POST", "/api/allergens", "{}");
  assert.equal(code3, 400);
  const [code4] = handle("GET", "/nope", "");
  assert.equal(code4, 404);
});
