const BASE_URL = 'http://localhost:8080';

/**
 * Get encounters by patient id
 */
export const getEncountersByPatientId = async (patientId, encounterId) => {
  const response = await fetch(`${BASE_URL}/patients/${patientId}/encounters/$(encounterId)`);

  if (!response.ok) {
    throw new Error('Failed to fetch encounters');
  }

  return response.json();
};
export const getEncounterById = async (patientId, encounterId) => {
  const response = await fetch(
    `${BASE_URL}/patients/${patientId}/encounters/${encounterId}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch encounter');
  }

  return response.json();
};
