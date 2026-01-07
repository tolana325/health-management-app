package edu.mtc.finalhealth.service;

import edu.mtc.finalhealth.entity.Patient;
import edu.mtc.finalhealth.exceptions.ConflictException;
import edu.mtc.finalhealth.exceptions.NotFoundException;
import edu.mtc.finalhealth.repository.EncounterRepository;
import edu.mtc.finalhealth.repository.PatientRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


@Service
public class PatientServiceImpl {

  @Autowired
  PatientRepository patientRepository;

  @Autowired
  EncounterRepository encounterRepository;

  /**
   * Returns all patients.
   */
  public List<Patient> getAllPatients() {
    return patientRepository.findAll();
  }

  /**
   * Returns a patient by id.
   *
   * @param id patient id
   * @return patient
   * @throws NotFoundException if patient does not exist
   */
  public Patient getPatientById(Long id) {
    return patientRepository.findById(id)
        .orElseThrow(() ->
            new NotFoundException("Patient not found with id: " + id));
  }

  /**
   * Creates a new patient.
   */
  public Patient createPatient(Patient patient) {
    return patientRepository.save(patient);
  }

  /**
   * Deletes a patient if no encounters exist.
   *
   * @param id patient id
   * @throws ConflictException if patient has encounters
   */
  public void deletePatient(Long id) {
    Patient patient = getPatientById(id);

    boolean hasEncounters = encounterRepository.existsByPatient(patient);
    if (hasEncounters) {
      throw new ConflictException(
          "Cannot delete patient with existing encounters");
    }

    patientRepository.delete(patient);
  }
}

