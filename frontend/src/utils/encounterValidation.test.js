import { describe, it, expect } from 'vitest';
import { validateEncounter } from './encounterValidation';

describe('validateEncounter', () => {
  it('returns errors when required fields are missing', () => {
    const data = {};

    const errors = validateEncounter(data);

    expect(Object.keys(errors).length).toBeGreaterThan(0);
  });

  it('returns empty object when all required fields are valid', () => {
    const data = {
      visitCode: 'A1B 2C3',
      provider: 'Test Hospital',
      billingCode: '123.456.789-12',
      icd10: 'A12',
      totalCost: 150,
      copay: 20,
      chiefComplaint: 'Headache',
      pulse: 80,
      systolic: 120,
      diastolic: 80,
      date: '2024-01-01',
    };

    const errors = validateEncounter(data);

    expect(Object.keys(errors).length).toBe(0);
  });
});
