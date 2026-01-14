export function validateEncounter(data) {
  const errors = {};

  if (!data.visitCode || data.visitCode.trim() === "") {
    errors.visitCode = "Visit code is required";
  }

  if (!data.provider || data.provider.trim() === "") {
    errors.provider = "Provider is required";
  }

  if (!data.billingCode || data.billingCode.trim() === "") {
    errors.billingCode = "Billing code is required";
  }

  if (!data.date) {
    errors.date = "Date is required";
  }

  return errors;
}
