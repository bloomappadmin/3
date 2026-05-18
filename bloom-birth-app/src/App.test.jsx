import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { formatValue, getDaysUntilDue, getDecisionGuidance } from "./App.jsx";

describe("birth plan helpers", () => {
  it("formats empty values", () => {
    expect(formatValue("")).toBe("No preference listed");
    expect(formatValue([])).toBe("No preference listed");
  });

  it("formats array values", () => {
    expect(formatValue(["Dim lights", "Music"])).toBe("Dim lights, Music");
  });

  it("returns null for missing due date", () => {
    expect(getDaysUntilDue()).toBeNull();
  });

  it("creates guidance for natural birth preference", () => {
    const result = getDecisionGuidance({ controlPreference: "I want the most natural experience possible" });
    expect(result.guidance[0]).toContain("low-intervention");
    expect(result.providerQuestions.length).toBeGreaterThan(0);
  });
});
