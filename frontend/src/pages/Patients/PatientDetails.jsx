import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPatientById } from '../../services/patientService';
import { getEncountersByPatientId } from '../../services/encounterService';

const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [encounters, setEncounters] = useState([]);
  const [error, setError] = useState(null);
  const [encounterError, setEncounterError] = useState(null);


  useEffect(() => {
    fetchPatient();
    fetchEncounters();
  }, [id]);

  const fetchPatient = async () => {
    try {
      const data = await getPatientById(id);
      setPatient(data);
    } catch {
      setError('Unable to load patient');
    }
  };

  const fetchEncounters = async () => {
    try {
      const data = await getEncountersByPatientId(id);
      setEncounters(data);
    } catch {
      setEncounterError('Unable to load encounters');
    }
  };

  if (error) return <p>{error}</p>;
  if (!patient) return <p>Loading patient...</p>;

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
<button
  onClick={() => navigate(`/patients/${id}/edit`)}
>
  Edit Patient
</button>


      <h3>Encounters</h3>
      <button
  onClick={() => navigate(`/patients/${id}/encounters/new`)}
>
  Create Encounter
</button>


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
