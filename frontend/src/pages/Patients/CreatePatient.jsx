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

  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPatient(form);
      navigate('/patients');
    } catch {
      setError('Unable to create patient');
    }
  };

  return (
    <div>
      <h2>Create Patient</h2>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <div key={key}>
            <label>{key}</label>
            <input
              name={key}
              value={form[key]}
              onChange={handleChange}
            />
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
