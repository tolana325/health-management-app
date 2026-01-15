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
   * Returns a list of all patients.
   *
   * @return list of patients
   */

  @GetMapping
  public List<Patient> getAllPatients() {
    return patientService.getAllPatients();
  }

  /**
   * Returns a patient by id.
   *
   * @param id patient id
   * @return patient data
   */

  @GetMapping("/{id}")
  public Patient getPatientById(@PathVariable Long id) {
    return patientService.getPatientById(id);
  }

  /**
   * Creates a new patient.
   *
   * @param patient patient data
   * @return created patient
   */

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Patient createPatient(@Valid @RequestBody Patient patient) {
    return patientService.createPatient(patient);
  }

  /**
   * Updates an existing patient.
   *
   * @param id      patient id
   * @param patient updated patient data
   * @return updated patient
   */

  @PutMapping("/{id}")
  public Patient updatePatient(@PathVariable Long id, @Valid @RequestBody Patient patient) {
    return patientService.updatePatient(id, patient);
  }

  /**
   * Deletes a patient by id if no encounters exist.
   *
   * @param id patient id
   */

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deletePatient(@PathVariable Long id) {
    patientService.deletePatient(id);
  }
}
