/* eslint-disable no-unused-vars */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import PatientsList from "./pages/Patients/PatientsList";
import PatientDetails from "./pages/Patients/PatientDetails";
import EditPatient from "./pages/Patients/EditPatient";
import CreatePatient from "./pages/Patients/CreatePatient";
import EncounterDetails from "./pages/Encounters/EncounterDetails";
import CreateEncounter from "./pages/Encounters/CreateEncounter";
import EditEncounter from "./pages/Encounters/EditEncounter";
import NotFound from "./components/NotFound";
import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/patients" replace />} />
        <Route path="/patients" element={<PatientsList />} />
        <Route path="/patients/:id" element={<PatientDetails />} />
        <Route path="/patients/:id/edit" element={<EditPatient />} />
        <Route path="/patients/new" element={<CreatePatient />} />

        <Route
          path="/patients/:patientId/encounters/:encounterId"
          element={<EncounterDetails />}
        />
        <Route
          path="/patients/:patientId/encounters/new"
          element={<CreateEncounter />}
        />
        <Route
          path="/patients/:patientId/encounters/:encounterId/edit"
          element={<EditEncounter />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
