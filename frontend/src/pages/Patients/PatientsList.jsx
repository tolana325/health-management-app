import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAllPatients, deletePatient } from "../../services/patientService";
import "./PatientsList.css";

/**
 * PatientList component.
 * Displays a list of patients and allows navigation
 * to view, create, and delete patient records.
 */
const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  const navigate = useNavigate();

  /**
   * Fetch all patients when the component loads.
   */
  useEffect(() => {
    fetchPatients();
  }, []);

  /**
   * Retrieves patients from the backend service.
   */
  const fetchPatients = async () => {
    try {
      const data = await getAllPatients();
      setPatients(data);
    } catch (err) {
      setError("Unable to load patients");
    }
  };
  
  /**
   * Deletes a patient by id.
   * Updates state after successful deletion.
   */
  const handleDelete = async (id) => {
    try {
      setDeleteError(null);
      await deletePatient(id);
      setPatients((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setDeleteError("Cannot delete patient with existing encounters");
    }
  };

  return (
    <div className="patients-page">
      <div className="patients-header">
        <h2 className="patients-title">Patients</h2>

        <button
          className="patients-create-button"
          onClick={() => navigate("/patients/new")}
        >
          Create Patient
        </button>
      </div>

      {deleteError && (
        <p className="patients-error">
          Cannot delete patient with existing encounters
        </p>
      )}

      {error && <p className="patients-error">{error}</p>}

      {patients.length === 0 && !error && (
        <p className="patients-empty">No patients found.</p>
      )}

      <div className="patients-grid">
        {patients.map((patient) => (
          <div className="patient-card" key={patient.id}>
            <div className="patient-main">
              <div className="patient-name">
                {patient.firstName} {patient.lastName}
              </div>

              <div className="patient-info">Age: {patient.age}</div>

              <div className="patient-info">Gender: {patient.gender}</div>
            </div>

            <div className="patient-actions">
              <button
                className="patient-button view"
                onClick={() => navigate(`/patients/${patient.id}`)}
              >
                View
              </button>

              <button
                className="patient-button delete"
                onClick={() => handleDelete(patient.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientList;
