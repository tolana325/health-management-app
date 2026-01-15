import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPatient } from "../../services/patientService";
import "./CreatePatient.css";

/**
 * CreatePatient page.
 * Allows creating a new patient.
 */
const CreatePatient = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    ssn: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    age: "",
    height: "",
    weight: "",
    insurance: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});

  /**
   * Validate patient form fields.
   */
  const validatePatient = () => {
    const newErrors = {};
    const isBlank = (v) => !v || v.trim() === "";

    if (isBlank(form.firstName)) newErrors.firstName = "First name is required";
    if (isBlank(form.lastName)) newErrors.lastName = "Last name is required";

    if (!/^\d{3}-\d{2}-\d{4}$/.test(form.ssn)) {
      newErrors.ssn = "SSN must be in format xxx-xx-xxxx";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email format";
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

    if (isBlank(form.insurance)) {
      newErrors.insurance = "Insurance is required";
    }

    if (!["Male", "Female", "Other"].includes(form.gender)) {
      newErrors.gender = "Gender must be Male, Female, or Other";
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
   * Submit new patient data.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validatePatient();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    await createPatient({
      ...form,
      age: Number(form.age),
      height: Number(form.height),
      weight: Number(form.weight),
    });

    navigate("/patients");
  };

  const fieldLabels = {
    firstName: "First Name",
    lastName: "Last Name",
    ssn: "SSN",
    email: "Email",
    street: "Street",
    city: "City",
    state: "State",
    zipCode: "Zip Code",
    age: "Age",
    height: "Height",
    weight: "Weight",
    insurance: "Insurance",
    gender: "Gender",
  };

  return (
    <div className="edit-patient-page">
      <h2 className="edit-title">Create Patient</h2>

      <form className="edit-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          {Object.keys(form).map((key) => (
            <div className="form-row" key={key}>
              <label className="form-label">{fieldLabels[key]}</label>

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

export default CreatePatient;
