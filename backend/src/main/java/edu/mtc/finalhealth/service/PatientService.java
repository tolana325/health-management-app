package edu.mtc.finalhealth.service;

import edu.mtc.finalhealth.entity.Patient;
import java.util.List;

/**
 * Defines business operations for managing patients.
 */
public interface PatientService {

  /**
   * Returns all patients.
   *
   * @return list of patients
   */
  List<Patient> getAllPatients();

  /**
   * Returns a patient by id.
   *
   * @param id patient id
   * @return patient data
   */
  Patient getPatientById(Long id);

  /**
   * Creates a new patient.
   *
   * @param patient patient data
   * @return created patient
   */
  Patient createPatient(Patient patient);

  /**
   * Updates an existing patient.
   *
   * @param id patient id
   * @param patient updated patient data
   * @return updated patient
   */
  Patient updatePatient(Long id, Patient patient);

  /**
   * Deletes a patient by id.
   *
   * @param id patient id
   */
  void deletePatient(Long id);
}
