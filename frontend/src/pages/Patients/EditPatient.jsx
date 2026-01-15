import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPatientById, updatePatient } from "../../services/patientService";
import "./EditPatient.css";

/**
 * EditPatient page.
 * Allows editing an existing patient.
 */
const EditPatient = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});

  /**
   * Load patient data when page opens.
   */
  useEffect(() => {
    fetchPatient();
  }, [id]);

  const fetchPatient = async () => {
    const data = await getPatientById(id);
    setForm({
      firstName: data.firstName ?? "",
      lastName: data.lastName ?? "",
      ssn: data.ssn ?? "",
      email: data.email ?? "",
      street: data.street ?? "",
      city: data.city ?? "",
      state: data.state ?? "",
      zipCode: data.zipCode ?? "",
      age: data.age ?? "",
      height: data.height ?? "",
      weight: data.weight ?? "",
      insurance: data.insurance ?? "",
      gender: data.gender ?? "",
    });
  };

  /**
   * Validate patient form fields.
   */
  const validatePatient = () => {
    const newErrors = {};
    const isBlank = (v) => !v || v.trim() === "";

    if (isBlank(form.firstName)) newErrors.firstName = "First name is required";
    if (isBlank(form.lastName)) newErrors.lastName = "Last name is required";

    if (!/^\d{3}-\d{2}-\d{4}$/.test(form.ssn)) {
      newErrors.ssn = "SSN must be xxx-xx-xxxx";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (isBlank(form.street)) newErrors.street = "Street is required";
    if (isBlank(form.city)) newErrors.city = "City is required";

    if (!/^[A-Z]{2}$/.test(form.state.trim())) {
      newErrors.state = "State must be a 2-letter code";
    }

    if (!/^\d{5}(-\d{4})?$/.test(form.zipCode)) {
      newErrors.zipCode = "Invalid zip code format";
    }

    if (isNaN(form.age) || Number(form.age) < 0) {
      newErrors.age = "Age must be a positive number";
    }

    if (isNaN(form.height) || Number(form.height) < 0) {
      newErrors.height = "Height must be a positive number";
    }

    if (isNaN(form.weight) || Number(form.weight) < 0) {
      newErrors.weight = "Weight must be a positive number";
    }

    if (isBlank(form.insurance)) newErrors.insurance = "Insurance is required";

    if (!["Male", "Female", "Other"].includes(form.gender)) {
      newErrors.gender = "Gender must be Male, Female, or Other";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  /**
   * Submit updated patient data.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validatePatient();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    await updatePatient(id, {
      id: Number(id),
      ...form,
      age: Number(form.age),
      height: Number(form.height),
      weight: Number(form.weight),
    });

    navigate(`/patients/${id}`);
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div className="edit-patient-page">
      <h2 className="edit-title">Edit Patient</h2>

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

export default EditPatient;
