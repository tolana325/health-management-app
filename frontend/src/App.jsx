import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import PatientsList from './pages/Patients/PatientsList';
import PatientDetails from './pages/Patients/PatientDetails';
import NotFound from './components/NotFound';
import EncounterDetails from './pages/Encounters/EncounterDetails';
import CreateEncounter from './pages/Encounters/CreateEncounter';



const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/patients" replace />} />
        <Route path="/patients" element={<PatientsList />} />
        <Route path="/patients/:id" element={<PatientDetails />} />
        <Route
  path="/patients/:patientId/encounters/:encounterId"
  element={<EncounterDetails />}
/>
<Route
  path="/patients/:patientId/encounters/new"
  element={<CreateEncounter />}
/>


        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
