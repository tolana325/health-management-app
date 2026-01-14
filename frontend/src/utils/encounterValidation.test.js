import { describe, it, expect } from "vitest";
import { validateEncounter } from "./encounterValidation";

describe("validateEncounter", () => {

  it("returns errors when required fields are missing", () => {
    const data = {
      visitCode: "",
      provider: "",
      billingCode: "",
      date: ""
    };

    const errors = validateEncounter(data);

    expect(errors.visitCode).toBeDefined();
    expect(errors.provider).toBeDefined();
    expect(errors.billingCode).toBeDefined();
    expect(errors.date).toBeDefined();
  });

  it("returns empty object when all required fields are valid", () => {
    const data = {
      visitCode: "A1B 2C3",
      provider: "Test Hospital",
      billingCode: "123.456.789-12",
      date: "2024-01-01"
    };

    const errors = validateEncounter(data);

    expect(Object.keys(errors).length).toBe(0);
  });

});

