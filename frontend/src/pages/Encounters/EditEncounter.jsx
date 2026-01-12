import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getEncounterById,
  updateEncounter,
} from '../../services/encounterService';

const EditEncounter = () => {
  const { patientId, encounterId } = useParams();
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

  useEffect(() => {
    fetchEncounter();
  }, [patientId, encounterId]);

  const fetchEncounter = async () => {
      const data = await getEncounterById(patientId, encounterId);
      setForm({
        notes: data.notes ?? '',
        visitCode: data.visitCode ?? '',
        provider: data.provider ?? '',
        billingCode: data.billingCode ?? '',
        icd10: data.icd10 ?? '',
        totalCost: data.totalCost ?? '',
        copay: data.copay ?? '',
        chiefComplaint: data.chiefComplaint ?? '',
        pulse: data.pulse ?? '',
        systolicPressure: data.systolicPressure ?? '',
        diastolicPressure: data.diastolicPressure ?? '',
        date: data.date ?? '',
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
 const validate = () => {
    const newErrors = {};

    if (!form.visitCode.trim() || !/^[A-Z]\d[A-Z] \d[A-Z]\d$/.test(form.visitCode)) {
      newErrors.visitCode = 'Invalid visit code format';
    }

    if (!form.provider.trim()) {
      newErrors.provider = 'Provider is required';
    }

    if (
      !form.billingCode.trim() ||
      !/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(form.billingCode)
    ) {
      newErrors.billingCode = 'Invalid billing code format';
    }

    if (!form.icd10.trim() || !/^[A-Z]\d{2}$/.test(form.icd10)) {
      newErrors.icd10 = 'Invalid ICD10 code';
    }

    if (form.totalCost === '' || isNaN(form.totalCost)) {
      newErrors.totalCost = 'Total cost must be a number';
    }

    if (form.copay === '' || isNaN(form.copay)) {
      newErrors.copay = 'Copay must be a number';
    }

    if (!form.chiefComplaint.trim()) {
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

    if (!form.date.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
      newErrors.date = 'Date must be YYYY-MM-DD';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;
      await updateEncounter(patientId, encounterId, {
      ...form,
      totalCost: Number(form.totalCost),
      copay: Number(form.copay),
      pulse: form.pulse ? Number(form.pulse) : null,
      systolic: form.systolic ? Number(form.systolic) : null,
      diastolic: form.diastolic ? Number(form.diastolic) : null,
    });

    navigate(`/patients/${patientId}`);
  };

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
            {errors[key] && <p>{errors[key]}</p>}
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
