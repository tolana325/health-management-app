package edu.mtc.finalhealth.service;

import edu.mtc.finalhealth.entity.Patient;
import edu.mtc.finalhealth.exceptions.ConflictException;
import edu.mtc.finalhealth.exceptions.NotFoundException;
import edu.mtc.finalhealth.repository.EncounterRepository;
import edu.mtc.finalhealth.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Implementation of patient-related business logic.
 */

@Service
public class PatientServiceImpl implements PatientService {

  @Autowired
  private PatientRepository patientRepository;

  @Autowired
  private EncounterRepository encounterRepository;

  /**
   * Returns all patients.
   *
   * @return list of patients
   */

  @Override
  public List<Patient> getAllPatients() {
    return patientRepository.findAll();
  }

  /**
   * Returns a patient by id.
   *
   * @param id patient id
   * @return patient data
   */

  @Override
  public Patient getPatientById(Long id) {
    return patientRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Patient not found with id: " + id));
  }

  /**
   * Creates a new patient.
   *
   * @param patient patient data
   * @return created patient
   */

  @Override
  public Patient createPatient(Patient patient) {

    if (patientRepository.existsByEmail(patient.getEmail())) {
      throw new ConflictException("Email already in use");
    }

    return patientRepository.save(patient);
  }

  /**
   * Updates an existing patient.
   *
   * @param id      patient id
   * @param patient updated patient data
   * @return updated patient
   */

  @Override
  public Patient updatePatient(Long id, Patient patient) {
    Patient existingPatient = getPatientById(id);

    boolean emailExists = patientRepository.existsByEmailAndIdNot(patient.getEmail(), id);
    if (emailExists) {
      throw new ConflictException("Email already in use");
    }

    existingPatient.updateFrom(patient);

    return patientRepository.save(existingPatient);
  }


  /**
   * Deletes a patient by id if no encounters exist.
   *
   * @param id patient id
   */

  @Override
  public void deletePatient(Long id) {
    Patient patient = getPatientById(id);
    boolean hasEncounters = encounterRepository.existsByPatient(patient);
    if (hasEncounters) {
      throw new ConflictException("Cannot delete patient with existing encounters");
    }

    patientRepository.delete(patient);
  }
}