import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getEncounterById,
  updateEncounter,
} from "../../services/encounterService";
import { validateEncounter } from "../../utils/encounterValidation";


/**
 * EditEncounter page.
 * Allows editing an existing encounter.
 */
const EditEncounter = () => {
  const { patientId, encounterId } = useParams();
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
   * Load encounter data on page load.
   */
  useEffect(() => {
    fetchEncounter();
  }, [patientId, encounterId]);

  const fetchEncounter = async () => {
    const data = await getEncounterById(patientId, encounterId);
    setForm({
      notes: data.notes ?? "",
      visitCode: data.visitCode ?? "",
      provider: data.provider ?? "",
      billingCode: data.billingCode ?? "",
      icd10: data.icd10 ?? "",
      totalCost: data.totalCost ?? "",
      copay: data.copay ?? "",
      chiefComplaint: data.chiefComplaint ?? "",
      pulse: data.pulse ?? "",
      systolicPressure: data.systolicPressure ?? "",
      diastolicPressure: data.diastolicPressure ?? "",
      date: data.date ?? "",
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
   * Submit updated encounter.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateEncounter(form);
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

export default EditEncounter;
