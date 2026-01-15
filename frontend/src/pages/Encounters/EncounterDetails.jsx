import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEncounterById } from "../../services/encounterService";
import "./EncounterDetails.css";

/**
 * EncounterDetails page.
 * Shows details for a single encounter.
 */
const EncounterDetails = () => {
  const { patientId, encounterId } = useParams();
  const navigate = useNavigate();

  const [encounter, setEncounter] = useState(null);
  const [error, setError] = useState(null);

  /**
   * Load encounter data on page load.
   */
  useEffect(() => {
    fetchEncounter();
  }, [encounterId]);

  const fetchEncounter = async () => {
    try {
      const data = await getEncounterById(patientId, encounterId);
      setEncounter(data);
    } catch {
      setError("Unable to load encounter");
    }
  };

  if (error) return <p className="details-error">{error}</p>;
  if (!encounter)
    return <p className="details-loading">Loading encounter...</p>;

  return (
    <div className="encounter-details-page">
      {/* Header */}
      <div className="details-header">
        <h2 className="details-title">Encounter Details</h2>

        <button
          className="details-button primary"
          onClick={() => navigate(`/patients/${patientId}/encounters/new`)}
        >
          Create Encounter
        </button>
      </div>

      {/* Encounter card */}
      <div className="details-card">
        <div className="details-grid">
          <div className="details-row">
            <span className="details-label">ID:</span>
            <span className="details-value">{encounter.id}</span>
          </div>

          <div className="details-row wide">
            <span className="details-label">Notes:</span>
            <span className="details-value">{encounter.notes}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Visit Code:</span>
            <span className="details-value">{encounter.visitCode}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Provider:</span>
            <span className="details-value">{encounter.provider}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Date:</span>
            <span className="details-value">{encounter.date}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Billing Code:</span>
            <span className="details-value">{encounter.billingCode}</span>
          </div>

          <div className="details-row">
            <span className="details-label">ICD-10:</span>
            <span className="details-value">{encounter.icd10}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Total Cost:</span>
            <span className="details-value">{encounter.totalCost}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Copay:</span>
            <span className="details-value">{encounter.copay}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Pulse:</span>
            <span className="details-value">{encounter.pulse}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Systolic:</span>
            <span className="details-value">{encounter.systolicPressure}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Diastolic:</span>
            <span className="details-value">{encounter.diastolicPressure}</span>
          </div>

          <div className="details-row wide">
            <span className="details-label">Chief Complaint:</span>
            <span className="details-value">{encounter.chiefComplaint}</span>
          </div>
        </div>

        {/* Edit button inside card */}
        <div className="details-actions">
          <button
            className="details-button secondary"
            onClick={() =>
              navigate(`/patients/${patientId}/encounters/${encounterId}/edit`)
            }
          >
            Edit Encounter
          </button>
        </div>
      </div>

      {/* Back button outside card */}
      <div className="details-back">
        <button className="details-button back" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    </div>
  );
};

export default EncounterDetails;
