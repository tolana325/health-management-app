import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { createEncounter } from "../../services/encounterService";
import { validateEncounter } from "../../utils/encounterValidation";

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

  const validationErrors = validateEncounter(form);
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
