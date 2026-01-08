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
public class EncounterServiceImpl implements EncounterService {

  @Autowired
  private EncounterRepository encounterRepository;

  @Autowired
  private PatientRepository patientRepository;

  /**
   * Creates a new encounter for a patient.
   */
  @Override
  public Encounter createEncounter(Long patientId, Encounter encounter) {

    Patient patient = patientRepository.findById(patientId)
        .orElseThrow(() ->
            new NotFoundException("Patient not found with id: " + patientId));

    encounter.setPatient(patient);
    return encounterRepository.save(encounter);
  }

  /**
   * Returns all encounters for a patient.
   */
  @Override
  public List<Encounter> getEncountersByPatient(Long patientId) {

    Patient patient = patientRepository.findById(patientId)
        .orElseThrow(() ->
            new NotFoundException("Patient not found with id: " + patientId));

    return encounterRepository.findByPatient(patient);
  }

  /**
   * Updates an existing encounter for a patient.
   */
  @Override
  public Encounter updateEncounter(
      Long patientId,
      Long encounterId,
      Encounter encounter
  ) {

    // 1. Patient must exist
    Patient patient = patientRepository.findById(patientId)
        .orElseThrow(() ->
            new NotFoundException("Patient not found with id: " + patientId));

    // 2. Encounter must exist
    Encounter existingEncounter = encounterRepository.findById(encounterId)
        .orElseThrow(() ->
            new NotFoundException("Encounter not found with id: " + encounterId));

    // 3. Encounter must belong to patient
    if (!existingEncounter.getPatient().getId().equals(patient.getId())) {
      throw new NotFoundException("Encounter does not belong to patient");
    }

    // 4. Ensure update, not insert
    encounter.setId(existingEncounter.getId());
    encounter.setPatient(patient);

    // 5. Save updated encounter
    return encounterRepository.save(encounter);
  }
}
