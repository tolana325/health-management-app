import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getEncounterById,
  updateEncounter,
} from '../../services/encounterService';

const EditEncounter = () => {
  const { patientId, encounterId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEncounter();
  }, [patientId, encounterId]);

  const fetchEncounter = async () => {
    try {
      const data = await getEncounterById(patientId, encounterId);
      setForm({
        notes: data.notes || '',
        visitCode: data.visitCode || '',
        provider: data.provider || '',
        billingCode: data.billingCode || '',
        icd10: data.icd10 || '',
        totalCost: data.totalCost || '',
        copay: data.copay || '',
        chiefComplaint: data.chiefComplaint || '',
        pulse: data.pulse || '',
        systolicPressure: data.systolicPressure || '',
        diastolicPressure: data.diastolicPressure || '',
        date: data.date || '',
      });
    } catch {
      setError('Unable to load encounter');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateEncounter(patientId, encounterId, form);
      navigate(`/patients/${patientId}`);
    } catch {
      setError('Unable to update encounter');
    }
  };

  if (error) return <p>{error}</p>;
  if (!form) return <p>Loading encounter...</p>;

  return (
    <div>
      <h2>Edit Encounter</h2>

      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <div key={key}>
            <label>{key}</label>
            <input
              name={key}
              value={form[key]}
              onChange={handleChange}
            />
          </div>
        ))}

        <button type="submit">Save</button>
        <button type="button" onClick={() => navigate(-1)}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EditEncounter;
