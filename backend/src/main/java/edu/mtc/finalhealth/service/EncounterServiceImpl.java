package edu.mtc.finalhealth.service;

import edu.mtc.finalhealth.entity.Encounter;
import edu.mtc.finalhealth.entity.Patient;
import edu.mtc.finalhealth.exceptions.NotFoundException;
import edu.mtc.finalhealth.repository.EncounterRepository;
import edu.mtc.finalhealth.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import org.springframework.web.server.ResponseStatusException;

/**
 * Implementation of encounter-related business logic.
 */

@Service
public class EncounterServiceImpl implements EncounterService {

  @Autowired
  private EncounterRepository encounterRepository;

  @Autowired
  private PatientRepository patientRepository;

  /**
   * Creates a new encounter for a patient.
   *
   * @param patientId patient id
   * @param encounter encounter data
   * @return created encounter
   */

  @Override
  public Encounter createEncounter(Long patientId, Encounter encounter) {
    Patient patient = patientRepository.findById(patientId)
        .orElseThrow(() -> new NotFoundException("Patient not found with id: " + patientId));
    encounter.setPatient(patient);
    return encounterRepository.save(encounter);
  }

  /**
   * Returns all encounters for a patient.
   *
   * @param patientId patient id
   * @return list of encounters
   */

  @Override
  public List<Encounter> getEncountersByPatient(Long patientId) {
    Patient patient = patientRepository.findById(patientId)
        .orElseThrow(() -> new NotFoundException("Patient not found with id: " + patientId));
    return encounterRepository.findByPatient(patient);
  }

  /**
   * Returns an encounter by id for a specific patient.
   *
   * @param patientId   patient id
   * @param encounterId encounter id
   * @return encounter data
   */

  @Override
  public Encounter getEncounterById(Long patientId, Long encounterId) {
    return encounterRepository.findById(encounterId)
        .filter(e -> e.getPatient().getId().equals(patientId)).orElseThrow(
            () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Encounter not found"));
  }

  /**
   * Updates an existing encounter for a patient.
   *
   * @param patientId   patient id
   * @param encounterId encounter id
   * @param encounter   updated encounter data
   * @return updated encounter
   */

  @Override
  public Encounter updateEncounter(Long patientId, Long encounterId, Encounter encounter) {

    Patient patient = patientRepository.findById(patientId)
        .orElseThrow(() -> new NotFoundException("Patient not found with id: " + patientId));
    Encounter existingEncounter = encounterRepository.findById(encounterId)
        .orElseThrow(() -> new NotFoundException("Encounter not found with id: " + encounterId));
    if (!existingEncounter.getPatient().getId().equals(patient.getId())) {
      throw new NotFoundException("Encounter does not belong to patient");
    }
    encounter.setId(existingEncounter.getId());
    encounter.setPatient(patient);
    return encounterRepository.save(encounter);
  }
}
