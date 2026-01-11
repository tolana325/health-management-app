package edu.mtc.finalhealth.service;

import edu.mtc.finalhealth.entity.Encounter;
import java.util.List;

public interface EncounterService {

  Encounter createEncounter(Long patientId, Encounter encounter);

  List<Encounter> getEncountersByPatient(Long patientId);

  Encounter updateEncounter(Long patientId, Long encounterId, Encounter encounter);

  Encounter getEncounterById(Long patientId, Long encounterId);
}
