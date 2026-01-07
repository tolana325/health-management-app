package edu.mtc.finalhealth.service;

import edu.mtc.finalhealth.entity.Encounter;
import edu.mtc.finalhealth.entity.Patient;
import edu.mtc.finalhealth.exceptions.NotFoundException;
import edu.mtc.finalhealth.repository.EncounterRepository;
import edu.mtc.finalhealth.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EncounterServiceImpl {

  @Autowired
  private EncounterRepository encounterRepository;

  @Autowired
  private PatientRepository patientRepository;

  /**
   * Creates a new encounter for a patient.
   *
   * @param patientId patient id
   * @param encounter encounter to create
   * @return saved encounter
   */
  public Encounter createEncounter(Long patientId, Encounter encounter) {
    Patient patient = patientRepository.findById(patientId)
        .orElseThrow(() ->
            new NotFoundException("Patient not found with id: " + patientId));

    encounter.setPatient(patient);
    return encounterRepository.save(encounter);
  }

  /**
   * Returns all encounters for a patient.
   *
   * @param patientId patient id
   * @return list of encounters
   */
  public List<Encounter> getEncountersByPatient(Long patientId) {
    Patient patient = patientRepository.findById(patientId)
        .orElseThrow(() ->
            new NotFoundException("Patient not found with id: " + patientId));

    return encounterRepository.findByPatient(patient);
  }
}
