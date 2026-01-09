import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { getPatientById } from '../../services/patientService';
import './PatientDetails.css';
import { getEncountersByPatientId } from '../../services/encounterService';


const PatientDetails = () => {

    const [encounters, setEncounters] = useState([]);
const [encounterError, setEncounterError] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [error, setError] = useState(null);

 useEffect(() => {
  fetchPatient();
}, [id]);


  const fetchPatient = async () => {
    try {
      const data = await getPatientById(id);
      setPatient(data);
    } catch (err) {
      setError('Unable to load patient details');
    }
  };

  if (error) {
    return <p>{error}</p>;
  }

  if (!patient) {
    return <p>Loading patient details...</p>;
  }
  useEffect(() => {
  fetchEncounters();
}, [id]);
  const fetchEncounters = async () => {
  try {
    const data = await getEncountersByPatientId(id);
    setEncounters(data);
  } catch (err) {
    setEncounterError('Unable to load encounters');
  }
};


  return (
    <div>
      <h2>Patient Details</h2>

      <p>
        <strong>Name:</strong> {patient.firstName} {patient.lastName}
      </p>
      <p>
        <strong>Age:</strong> {patient.age}
      </p>
      <p>
        <strong>Gender:</strong> {patient.gender}
      </p>

      <button onClick={() => navigate('/patients')}>
        Back to Patients
      </button>
      <h3>Encounters</h3>

{encounterError && <p>{encounterError}</p>}

{encounters.length === 0 && !encounterError && (
  <p>No encounters found.</p>
)}

<ul>
  {encounters.map((encounter) => (
    <li key={encounter.id}>
  {encounter.visitCode} — {encounter.provider} — {encounter.date}

  <button
    onClick={() =>
      navigate(`/patients/${id}/encounters/${encounter.id}`)
    }
  >
    View Details
  </button>
</li>

  ))}
</ul>

    </div>
  );
};

export default PatientDetails;
