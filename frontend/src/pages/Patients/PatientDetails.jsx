import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPatientById } from "../../services/patientService";
import { getEncountersByPatientId } from "../../services/encounterService";
import "./PatientDetails.css";

/**
 * PatientDetails component.
 * Displays detailed patient information and a list of related encounters.
 */
const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [encounters, setEncounters] = useState([]);
  const [error, setError] = useState(null);
  const [encounterError, setEncounterError] = useState(null);

  /**
   * Load patient details and encounters on component mount
   * and when patient id changes.
   */
  useEffect(() => {
    fetchPatient();
    fetchEncounters();
  }, [id]);

  /**
   * Fetch patient by id.
   */
  const fetchPatient = async () => {
    try {
      const data = await getPatientById(id);
      setPatient(data);
    } catch {
      setError("Unable to load patient");
    }
  };

  /**
   * Fetch encounters for the current patient.
   */
  const fetchEncounters = async () => {
    try {
      const data = await getEncountersByPatientId(id);
      setEncounters(data);
    } catch {
      setEncounterError("Unable to load encounters");
    }
  };

  if (error) return <p>{error}</p>;
  if (!patient) return <p>Loading patient...</p>;

  return (
    <div className="patient-details-page">
      {/* HEADER */}
      <div className="details-header">
        <h2 className="details-title">Patient Details</h2>

        <button
          className="details-button primary"
          onClick={() => navigate(`/patients/${id}/encounters/new`)}
        >
          Create Encounter
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="details-content">
        {/* LEFT: PATIENT CARD */}
        <div className="patient-info-card">
          <div className="patient-info-grid">
            <div className="patient-info-row">
              <span>ID:</span> {patient.id}
            </div>
            <div className="patient-info-row">
              <span>Name:</span> {patient.firstName} {patient.lastName}
            </div>
            <div className="patient-info-row">
              <span>Email:</span> {patient.email}
            </div>
            <div className="patient-info-row">
              <span>SSN:</span> {patient.ssn}
            </div>
            <div className="patient-info-row">
              <span>Address:</span>
              {patient.street}, {patient.city}, {patient.state}{" "}
              {patient.zipCode}
            </div>
            <div className="patient-info-row">
              <span>Age:</span> {patient.age}
            </div>
            <div className="patient-info-row">
              <span>Height:</span> {patient.height}
            </div>
            <div className="patient-info-row">
              <span>Weight:</span> {patient.weight}
            </div>
            <div className="patient-info-row">
              <span>Gender:</span> {patient.gender}
            </div>
            <div className="patient-info-row">
              <span>Insurance:</span> {patient.insurance}
            </div>
          </div>

          {/* EDIT BUTTON INSIDE CARD */}
          <div className="patient-card-actions">
            <button
              className="details-button secondary"
              onClick={() => navigate(`/patients/${id}/edit`)}
            >
              Edit Patient
            </button>
          </div>
        </div>

        {/* RIGHT: ENCOUNTERS */}
        <div>
          <h3 className="encounters-title">Encounters</h3>

          {encounterError && <p className="details-error">{encounterError}</p>}

          {encounters.length === 0 && !encounterError && (
            <p className="details-empty">No encounters found.</p>
          )}

          <div className="encounters-list">
            {encounters.map((encounter) => (
              <div className="encounter-row" key={encounter.id}>
                <span>
                  {encounter.visitCode} — {encounter.provider} —{" "}
                  {encounter.date}
                </span>

                <button
                  className="details-button secondary"
                  onClick={() =>
                    navigate(`/patients/${id}/encounters/${encounter.id}`)
                  }
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="details-footer">
        <button
          className="details-button danger"
          onClick={() => navigate("/patients")}
        >
          Back to Patient List
        </button>
      </div>
    </div>
  );
};

export default PatientDetails;
