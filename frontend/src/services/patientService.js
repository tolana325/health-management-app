const BASE_URL = 'http://localhost:8080';

/**
 * Get all patients
 */
export const getAllPatients = async () => {
  const response = await fetch(`${BASE_URL}/patients`);

  if (!response.ok) {
    throw new Error('Failed to fetch patients');
  }

  return response.json();
};

/**
 * Get patient by id
 */
export const getPatientById = async (id) => {
  const response = await fetch(`${BASE_URL}/patients/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch patient');
  }

  return response.json();
};
export const updatePatient = async (id, patient) => {
  const response = await fetch(
    `${BASE_URL}/patients/${id}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patient),
    }
  );

  if (!response.ok) {
    throw new Error('Failed to update patient');
  }

  return response.json();
};
export const createPatient = async (patient) => {
  const response = await fetch(`${BASE_URL}/patients`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(patient),
  });

  if (!response.ok) {
    throw new Error('Failed to create patient');
  }

  return response.json();
};
export const deletePatient = async (id) => {
  const response = await fetch(`${BASE_URL}/patients/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    if (response.status === 409) {
      throw new Error('Patient has encounters');
    }
    throw new Error('Failed to delete patient');
  }
};
