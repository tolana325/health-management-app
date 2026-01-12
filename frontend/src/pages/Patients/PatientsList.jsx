import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getAllPatients } from '../../services/patientService';
import './PatientsList.css';

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState(null);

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

  return (
    <div>
      <h2>Patients</h2>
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
            
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PatientList;
