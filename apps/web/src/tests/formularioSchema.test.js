import { describe, it } from "node:test";
import assert from "node:assert";
import { formularioSchema, FORM_DEFAULTS } from "../models/formularioSchema.js";

const VALID_DATA = {
  ...FORM_DEFAULTS,
  simpleText: "Bryan Flores",
  webUrl: "https://ejemplo.com",
  multilineText: "Descripción detallada del usuario.",
  technology: "react",
  tools: ["docker", "git"],
  browser: "Google Chrome",
  interests: ["web", "cloud"],
  workMode: "remoto",
  eventDate: "2026-11-29",
  extraNumber: 15,
  volumeRange: 60
};

describe("formularioSchema validation tests", () => {
  it("passes validation with complete valid payload", () => {
    const result = formularioSchema.safeParse(VALID_DATA);
    assert.strictEqual(result.success, true);
  });

  it("fails when simpleText is shorter than 2 characters", () => {
    const result = formularioSchema.safeParse({ ...VALID_DATA, simpleText: "A" });
    assert.strictEqual(result.success, false);
    assert.strictEqual(result.error.issues.some((i) => i.path.includes("simpleText")), true);
  });

  it("fails when webUrl is an invalid URL structure", () => {
    const result = formularioSchema.safeParse({ ...VALID_DATA, webUrl: "not-a-valid-url" });
    assert.strictEqual(result.success, false);
    assert.strictEqual(result.error.issues.some((i) => i.path.includes("webUrl")), true);
  });

  it("fails when technology selection is empty", () => {
    const result = formularioSchema.safeParse({ ...VALID_DATA, technology: "" });
    assert.strictEqual(result.success, false);
    assert.strictEqual(result.error.issues.some((i) => i.path.includes("technology")), true);
  });

  it("fails when interests array has no selections", () => {
    const result = formularioSchema.safeParse({ ...VALID_DATA, interests: [] });
    assert.strictEqual(result.success, false);
    assert.strictEqual(result.error.issues.some((i) => i.path.includes("interests")), true);
  });
});
