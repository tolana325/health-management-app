import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getAllPatients, deletePatient } from '../../services/patientService';
import './PatientsList.css';



const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);


  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const data = await getAllPatients();
      setPatients(data);
    } catch (err) {
      setError('Unable to load patients');
    }
  };
const handleDelete = async (id) => {
  try {
    setDeleteError(null);
    await deletePatient(id);
    setPatients((prev) => prev.filter((p) => p.id !== id));
  } catch (err) {
    setDeleteError('Cannot delete patient with existing encounters');
  }
};


  return (
    <div>
      <h2>Patients</h2>

{deleteError && (
  <p style={{ color: 'red' }}>
    Cannot delete patient with existing encounters
  </p>
)}

<button onClick={() => navigate('/patients/new')}>
  Create Patient
</button>
      {error && <p>{error}</p>}

      {patients.length === 0 && !error && <p>No patients found.</p>}

      <ul>
        {patients.map((patient) => (
          <li key={patient.id}>
            {patient.firstName} {patient.lastName} — Age: {patient.age}, Gender:{' '}
            {patient.gender}

            <button
              onClick={() => navigate(`/patients/${patient.id}`)}
            >
              View Details
            </button>
            <button onClick={() => handleDelete(patient.id)}>
  Delete
</button>

          </li>
        ))}
      </ul>
    </div>
  );
};

export default PatientList;
