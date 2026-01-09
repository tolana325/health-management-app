const BASE_URL = 'http://localhost:8080';

/**
 * Get encounters by patient id
 */
export const getEncountersByPatientId = async (patientId) => {
  const response = await fetch(`${BASE_URL}/patients/${patientId}/encounters`)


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
export const createEncounter = async (patientId, encounter) => {
  const response = await fetch(
    `${BASE_URL}/patients/${patientId}/encounters`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(encounter),
    }
  );

  if (!response.ok) {
    throw new Error('Failed to create encounter');
  }

  return response.json();
};
export const updateEncounter = async (patientId, encounterId, encounter) => {
  const response = await fetch(
    `${BASE_URL}/patients/${patientId}/encounters/${encounterId}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(encounter),
    }
  );

  if (!response.ok) {
    throw new Error('Failed to update encounter');
  }

  return response.json();
};
