package edu.mtc.finalhealth.service;

import edu.mtc.finalhealth.entity.Encounter;
import java.util.List;

public interface EncounterService {

  /**
   * Creates a new encounter for a patient.
   *
   * @param patientId patient id
   * @param encounter encounter to create
   * @return saved encounter
   */
  Encounter createEncounter(Long patientId, Encounter encounter);

  /**
   * Returns all encounters for a patient.
   *
   * @param patientId patient id
   * @return list of encounters
   */
  List<Encounter> getEncountersByPatient(Long patientId);

  /**
   * Updates an existing encounter for a patient.
   *
   * @param patientId patient id
   * @param encounterId encounter id
   * @param encounter updated encounter data
   * @return updated encounter
   */
  Encounter updateEncounter(Long patientId, Long encounterId, Encounter encounter);
}
