import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { getEncounterById } from '../../services/encounterService';
import './EncounterDetails.css';

const EncounterDetails = () => {
  const { patientId, encounterId } = useParams();
  const navigate = useNavigate();

  const [encounter, setEncounter] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEncounter();
  }, [patientId, encounterId]);

  const fetchEncounter = async () => {
    try {
      const data = await getEncounterById(patientId, encounterId);
      setEncounter(data);
    } catch (err) {
      setError('Unable to load encounter details');
    }
  };

  if (error) {
    return <p>{error}</p>;
  }

  if (!encounter) {
    return <p>Loading encounter...</p>;
  }

  return (
    <div>
      <h2>Encounter Details</h2>

      <p><strong>ID:</strong> {encounter.id}</p>
      <p><strong>Notes:</strong> {encounter.notes}</p>
       <p><strong>Visit Code:</strong> {encounter.visitCode}</p>
      
       <p><strong>Provider:</strong> {encounter.provider}</p>
      <p><strong>Billing Code:</strong> {encounter.billingCode}</p>
      <p><strong>ICD10:</strong> {encounter.icd10}</p>
      <p><strong>Total Cost:</strong> {encounter.totalCost}</p>
      <p><strong>Copay:</strong> {encounter.copay}</p>
      <p><strong>Chief Complaint:</strong> {encounter.chiefComplaint}</p>
      <p><strong>Pulse:</strong> {encounter.pulse}</p>
      <p><strong>Systolic:</strong> {encounter.systolicPressure}</p>
      <p><strong>Diastolic:</strong> {encounter.diastolicPressure}</p> 
      <p><strong>Date:</strong> {encounter.date}</p>
     

      <button onClick={() => navigate(`/patients/${patientId}`)}>
        Back to Patient Details
      </button>
      <button
  onClick={() =>
    navigate(`/patients/${patientId}/encounters/${encounterId}/edit`)
  }
>
  Edit Encounter
</button>

    </div>
  );
};

export default EncounterDetails;
