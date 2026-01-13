package edu.mtc.finalhealth.controller;

import edu.mtc.finalhealth.entity.Patient;
import edu.mtc.finalhealth.service.PatientServiceImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller responsible for managing patient-related operations. Provides endpoints for
 * creating, retrieving, updating, and deleting patients.
 */

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/patients")
public class PatientController {

  @Autowired
  private PatientServiceImpl patientService;

  /**
   * GET /patients Returns all patients.
   */
  @GetMapping
  public List<Patient> getAllPatients() {
    return patientService.getAllPatients();
  }

  /**
   * GET /patients/{id} Returns a patient by id.
   */
  @GetMapping("/{id}")
  public Patient getPatientById(@PathVariable Long id) {
    return patientService.getPatientById(id);
  }

  /**
   * POST /patients Creates a new patient.
   */
  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Patient createPatient(@Valid @RequestBody Patient patient) {
    return patientService.createPatient(patient);
  }

  /**
   * PUT /patients/{id} Updates an existing patient.
   */
  @PutMapping("/{id}")
  public Patient updatePatient(@PathVariable Long id, @Valid @RequestBody Patient patient) {
    return patientService.updatePatient(id, patient);
  }

  /**
   * DELETE /patients/{id} Deletes a patient if no encounters exist.
   */
  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deletePatient(@PathVariable Long id) {
    patientService.deletePatient(id);
  }
}
