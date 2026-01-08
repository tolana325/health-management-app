package edu.mtc.finalhealth.controller;

import edu.mtc.finalhealth.entity.Encounter;
import edu.mtc.finalhealth.service.EncounterServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/patients/{patientId}/encounters")
public class EncounterController {

  @Autowired
  private EncounterServiceImpl encounterService;

  /**
   * Creates a new encounter for a patient.
   *
   * @param patientId patient id
   * @param encounter encounter data
   * @return created encounter
   */
  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Encounter createEncounter(
      @PathVariable Long patientId,
      @RequestBody Encounter encounter
  ) {
    return encounterService.createEncounter(patientId, encounter);
  }
  @PutMapping("/{encounterId}")
  public Encounter updateEncounter(
      @PathVariable Long patientId,
      @PathVariable Long encounterId,
      @RequestBody Encounter encounter
  ) {
    return encounterService.updateEncounter(patientId, encounterId, encounter);
  }

  /**
   * Returns all encounters for a patient.
   *
   * @param patientId patient id
   * @return list of encounters
   */
  @GetMapping
  public List<Encounter> getEncountersByPatient(@PathVariable Long patientId) {
    return encounterService.getEncountersByPatient(patientId);
  }
}
