package edu.mtc.finalhealth.controller;

import edu.mtc.finalhealth.entity.Encounter;
import edu.mtc.finalhealth.service.EncounterServiceImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller responsible for managing encounter-related operations. Provides endpoints for
 * creating and retrieving patient encounters.
 */

@CrossOrigin(origins = "http://localhost:5173")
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
      @Valid @RequestBody Encounter encounter
  ) {
    return encounterService.createEncounter(patientId, encounter);
  }

  /**
   * Updates an existing encounter for a patient.
   *
   * @param patientId   patient id
   * @param encounterId encounter id
   * @param encounter   updated encounter data
   * @return updated encounter
   */

  @PutMapping("/{encounterId}")
  public Encounter updateEncounter(
      @PathVariable Long patientId,
      @PathVariable Long encounterId,
      @Valid @RequestBody Encounter encounter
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

  /**
   * Retrieves an encounter by id for a specific patient.
   *
   * @param patientId   patient id
   * @param encounterId encounter id
   * @return the requested encounter
   */

  @GetMapping("/{encounterId}")
  public Encounter getEncounterById(
      @PathVariable Long patientId,
      @PathVariable Long encounterId
  ) {
    return encounterService.getEncounterById(patientId, encounterId);
  }

}
