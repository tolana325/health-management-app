package edu.mtc.finalhealth.service;

import edu.mtc.finalhealth.entity.Encounter;
import java.util.List;

/**
 * Defines business operations for managing encounters.
 */

public interface EncounterService {

  Encounter createEncounter(Long patientId, Encounter encounter);

  List<Encounter> getEncountersByPatient(Long patientId);

  Encounter updateEncounter(Long patientId, Long encounterId, Encounter encounter);

  Encounter getEncounterById(Long patientId, Long encounterId);
}
