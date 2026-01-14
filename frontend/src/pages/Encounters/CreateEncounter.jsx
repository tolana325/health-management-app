import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { createEncounter } from "../../services/encounterService";
/**
 * CreateEncounter page.
 * Allows creating a new encounter.
 */
const CreateEncounter = () => {
  const { patientId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    notes: "",
    visitCode: "",
    provider: "",
    billingCode: "",
    icd10: "",
    totalCost: "",
    copay: "",
    chiefComplaint: "",
    pulse: "",
    systolicPressure: "",
    diastolicPressure: "",
    date: "",
  });

  const [errors, setErrors] = useState({});

  /**
   * Validate encounter form fields.
   */
  const validateEncounter = () => {
    const newErrors = {};
    const isBlank = (v) => !v || v.trim() === "";

    if (!/^[A-Z]\d[A-Z] \d[A-Z]\d$/.test(form.visitCode)) {
      newErrors.visitCode = "Visit code must be in format A1B 2C3";
    }

    if (isBlank(form.provider)) {
      newErrors.provider = "Provider is required";
    }

    if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(form.billingCode)) {
      newErrors.billingCode = "Billing code must be xxx.xxx.xxx-xx";
    }

    if (!/^[A-Z]\d{2}$/.test(form.icd10)) {
      newErrors.icd10 = "ICD10 must be in format A12";
    }

    if (isNaN(form.totalCost)) {
      newErrors.totalCost = "Total cost must be a number";
    }

    if (isNaN(form.copay)) {
      newErrors.copay = "Copay must be a number";
    }

    if (isBlank(form.chiefComplaint)) {
      newErrors.chiefComplaint = "Chief complaint is required";
    }

    if (form.pulse !== "" && isNaN(form.pulse)) {
      newErrors.pulse = "Pulse must be a number";
    }

    if (form.systolicPressure !== "" && isNaN(form.systolicPressure)) {
      newErrors.systolicPressure = "Systolic pressure must be a number";
    }

    if (form.diastolicPressure !== "" && isNaN(form.diastolicPressure)) {
      newErrors.diastolicPressure = "Diastolic pressure must be a number";
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
      newErrors.date = "Date must be in format YYYY-MM-DD";
    }

    return newErrors;
  };

  /**
   * Handle input change.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  
  /**
   * Submit new encounter data.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEncounter();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    await createEncounter(patientId, form);
    navigate(`/patients/${patientId}`);
  };

  return (
    <div className="edit-patient-page">
      <h2 className="edit-title">Create Encounter</h2>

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

              {errors[key] && <span className="form-error">{errors[key]}</span>}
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

export default CreateEncounter;
