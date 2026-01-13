package edu.mtc.finalhealth.service;

import edu.mtc.finalhealth.entity.Patient;
import java.util.List;

/**
 * Defines business operations for managing patients.
 */

public interface PatientService {

  List<Patient> getAllPatients();

  Patient getPatientById(Long id);

  Patient createPatient(Patient patient);

  Patient updatePatient(Long id, Patient patient);

  void deletePatient(Long id);
}
