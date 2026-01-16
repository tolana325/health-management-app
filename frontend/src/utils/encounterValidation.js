export default function validateEncounter(data) {
  const errors = {};

  if (!data.visitCode || data.visitCode.trim() === '') {
    errors.visitCode = 'Visit code is required';
  }

  if (!data.provider || data.provider.trim() === '') {
    errors.provider = 'Provider is required';
  }

  if (!data.billingCode || data.billingCode.trim() === '') {
    errors.billingCode = 'Billing code is required';
  }

  if (!data.date) {
    errors.date = 'Date is required';
  }
  if (
    data.totalCost === ''
    || data.totalCost === undefined
    || Number.isNaN(data.totalCost)
    || Number(data.totalCost) < 0
  ) {
    errors.totalCost = 'Total cost must be a number';
  }

  if (
    data.copay === ''
    || data.copay === undefined
    || Number.isNaN(data.copay)
    || Number(data.copay) < 0
  ) {
    errors.copay = 'Copay must be a number';
  }

  if (
    data.pulse !== ''
    && data.pulse !== undefined
    && (Number.isNaN(data.pulse) || Number(data.pulse) < 0)
  ) {
    errors.pulse = 'Pulse must be a number';
  }

  if (
    data.systolicPressure !== ''
    && data.systolicPressure !== undefined
    && (Number.isNaN(data.systolicPressure) || Number(data.systolicPressure) < 0)
  ) {
    errors.systolicPressure = 'Systolic pressure must be a number';
  }

  if (
    data.diastolicPressure !== ''
    && data.diastolicPressure !== undefined
    && (Number.isNaN(data.diastolicPressure) || Number(data.diastolicPressure) < 0)
  ) {
    errors.diastolicPressure = 'Diastolic pressure must be a number';
  }

  return errors;
}
