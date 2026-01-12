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

  const [errors, setErrors] = useState({});
const validateEncounter = () => {
    const newErrors = {};
    const isBlank = (v) => !v || v.trim() === '';

    if (!/^[A-Z]\d[A-Z] \d[A-Z]\d$/.test(form.visitCode)) {
      newErrors.visitCode = 'Visit code must be in format A1B 2C3';
    }

    if (isBlank(form.provider)) {
      newErrors.provider = 'Provider is required';
    }

    if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(form.billingCode)) {
      newErrors.billingCode = 'Billing code must be xxx.xxx.xxx-xx';
    }

    if (!/^[A-Z]\d{2}$/.test(form.icd10)) {
      newErrors.icd10 = 'ICD10 must be in format A12';
    }

    if (isNaN(form.totalCost)) {
      newErrors.totalCost = 'Total cost must be a number';
    }

    if (isNaN(form.copay)) {
      newErrors.copay = 'Copay must be a number';
    }

    if (isBlank(form.chiefComplaint)) {
      newErrors.chiefComplaint = 'Chief complaint is required';
    }

    if (form.pulse !== '' && isNaN(form.pulse)) {
      newErrors.pulse = 'Pulse must be a number';
    }

    if (form.systolicPressure !== '' && isNaN(form.systolicPressure)) {
      newErrors.systolicPressure = 'Systolic pressure must be a number';
    }

    if (form.diastolicPressure !== '' && isNaN(form.diastolicPressure)) {
      newErrors.diastolicPressure = 'Diastolic pressure must be a number';
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
      newErrors.date = 'Date must be in format YYYY-MM-DD';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEncounter();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

      await createEncounter(patientId, form);
      navigate(`/patients/${patientId}`);
    
  };

  return (
    <div>
      <h2>Create Encounter</h2>

      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <div key={key}>
            <label>{key}</label>
            <input
              name={key}
              value={form[key]}
              onChange={handleChange}
            />
            {errors[key] && <p>{errors[key]}</p>}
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
