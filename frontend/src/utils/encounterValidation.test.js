
import { describe, it, expect } from "vitest";
import { validateEncounter } from "./encounterValidation";

describe("validateEncounter", () => {
  it("returns errors when required fields are missing", () => {
    const data = {
      visitCode: "",
      provider: "",
      billingCode: "",
      date: "",
      totalCost: "",
      copay: "",
    };

    const errors = validateEncounter(data);

    expect(errors.visitCode).toBeDefined();
    expect(errors.provider).toBeDefined();
    expect(errors.billingCode).toBeDefined();
    expect(errors.date).toBeDefined();
    expect(errors.totalCost).toBeDefined();
    expect(errors.copay).toBeDefined();
  });

  it("returns empty object when all fields are valid", () => {
    const data = {
      visitCode: "A123",
      provider: "Test Provider",
      billingCode: "BILL-001",
      date: "2024-01-01",
      totalCost: 100,
      copay: 20,
      pulse: 70,
      systolicPressure: 120,
      diastolicPressure: 80,
    };

    const errors = validateEncounter(data);

    expect(Object.keys(errors).length).toBe(0);
  });
});
