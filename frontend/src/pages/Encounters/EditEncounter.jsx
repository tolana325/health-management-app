import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getEncounterById,
  updateEncounter,
} from '../../services/encounterService';

/**
 * EditEncounter page.
 * Allows editing an existing encounter.
 */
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

  /**
   * Load encounter data on page load.
   */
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

  /**
   * Handle input changes.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  /**
   * Validate encounter form.
   */
  const validate = () => {
    const newErrors = {};

    if (!/^[A-Z]\d[A-Z] \d[A-Z]\d$/.test(form.visitCode)) {
      newErrors.visitCode = 'Invalid visit code format';
    }

    if (!form.provider.trim()) {
      newErrors.provider = 'Provider is required';
    }

    if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(form.billingCode)) {
      newErrors.billingCode = 'Invalid billing code format';
    }

    if (!/^[A-Z]\d{2}$/.test(form.icd10)) {
      newErrors.icd10 = 'Invalid ICD-10 code';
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

    if (form.pulse && isNaN(form.pulse)) {
      newErrors.pulse = 'Pulse must be a number';
    }

    if (form.systolicPressure && isNaN(form.systolicPressure)) {
      newErrors.systolicPressure = 'Systolic pressure must be a number';
    }

    if (form.diastolicPressure && isNaN(form.diastolicPressure)) {
      newErrors.diastolicPressure = 'Diastolic pressure must be a number';
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
      newErrors.date = 'Date must be YYYY-MM-DD';
    }

    return newErrors;
  };

  /**
   * Submit updated encounter.
   */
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
      systolicPressure: form.systolicPressure
        ? Number(form.systolicPressure)
        : null,
      diastolicPressure: form.diastolicPressure
        ? Number(form.diastolicPressure)
        : null,
    });

    navigate(`/patients/${patientId}`);
  };

  return (
    <div className="edit-patient-page">
      <h2 className="edit-title">Edit Encounter</h2>

      <form className="edit-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          {Object.keys(form).map((key) => (
            <div className="form-row" key={key}>
              <label className="form-label">{key}</label>

              <input
                className="form-input"
                name={key}
                value={form[key]}
                onChange={handleChange}
              />

              {errors[key] && (
                <span className="form-error">{errors[key]}</span>
              )}
            </div>
          ))}
        </div>

        <div className="form-actions">
          <button type="submit" className="form-button primary">
            Save
          </button>

          <button
            type="button"
            className="form-button secondary"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditEncounter;
