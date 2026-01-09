import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createEncounter } from '../../services/encounterService';

const CreateEncounter = () => {
  const { patientId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    notes: '',
    visitCode: '',
    provider: '',
    billingCode: '',
    icd10: '',
    totalCost: '',
    copay: '',
    chiefComplaint: '',
    pulse: '',
    systolicPressure: '',
    diastolicPressure: '',
    date: '',
  });

  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createEncounter(patientId, form);
      navigate(`/patients/${patientId}`);
    } catch {
      setError('Unable to create encounter');
    }
  };

  return (
    <div>
      <h2>Create Encounter</h2>

      {error && <p>{error}</p>}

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

        <button type="submit">Submit</button>
        <button type="button" onClick={() => navigate(-1)}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default CreateEncounter;
