import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getPatientById,
  updatePatient,
} from '../../services/patientService';

const EditPatient = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPatient();
  }, [id]);

  const fetchPatient = async () => {
    try {
      const data = await getPatientById(id);
      setForm({
        firstName: data.firstName ?? '',
  lastName: data.lastName ?? '',
  ssn: data.ssn ?? '',
  email: data.email ?? '',
  street: data.street ?? '',
  city: data.city ?? '',
  state: data.state ?? '',
  zipCode: data.zipCode ?? '',
  age: data.age ?? '',
  height: data.height ?? '',
  weight: data.weight ?? '',
  insurance: data.insurance ?? '',
  gender: data.gender ?? '',
      });
    } catch {
      setError('Unable to load patient');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
     await updatePatient(id, {
  id: Number(id),
  ...form,
  age: Number(form.age),
  height: Number(form.height),
  weight: Number(form.weight),
});

      navigate(`/patients/${id}`);
    } catch {
      setError('Unable to update patient');
    }
  };

  if (error) return <p>{error}</p>;
  if (!form) return <p>Loading patient...</p>;

  return (
    <div>
      <h2>Edit Patient</h2>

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

export default EditPatient;
