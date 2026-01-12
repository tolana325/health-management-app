import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPatient } from '../../services/patientService';

const CreatePatient = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    ssn: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    age: '',
    height: '',
    weight: '',
    insurance: '',
    gender: '',
  });

  const [errors, setErrors] = useState({});
 const validatePatient = () => {
    const newErrors = {};

    const isBlank = (v) => !v || v.trim() === '';

    if (isBlank(form.firstName)) newErrors.firstName = 'First name is required';
    if (isBlank(form.lastName)) newErrors.lastName = 'Last name is required';

    if (!/^\d{3}-\d{2}-\d{4}$/.test(form.ssn)) {
      newErrors.ssn = 'SSN must be in format xxx-xx-xxxx';
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (isBlank(form.street)) newErrors.street = 'Street is required';
    if (isBlank(form.city)) newErrors.city = 'City is required';

    if (!/^[A-Z]{2}$/.test(form.state)) {
      newErrors.state = 'State must be a 2-letter code';
    }

    if (!/^\d{5}(-\d{4})?$/.test(form.zipCode)) {
      newErrors.zipCode = 'Invalid zip code format';
    }

    if (isNaN(form.age)) newErrors.age = 'Age must be a number';
    if (isNaN(form.height)) newErrors.height = 'Height must be a number';
    if (isNaN(form.weight)) newErrors.weight = 'Weight must be a number';

    if (isBlank(form.insurance)) newErrors.insurance = 'Insurance is required';

    if (!['Male', 'Female', 'Other'].includes(form.gender)) {
      newErrors.gender = 'Gender must be Male, Female, or Other';
    }

    return newErrors;
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     const validationErrors = validatePatient();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;
   
      await createPatient(form);
      navigate('/patients');

  };

  return (
    <div>
      <h2>Create Patient</h2>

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

export default CreatePatient;
