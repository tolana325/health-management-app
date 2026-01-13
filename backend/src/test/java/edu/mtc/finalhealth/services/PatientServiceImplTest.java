package edu.mtc.finalhealth.services;

import edu.mtc.finalhealth.service.PatientServiceImpl;
import edu.mtc.finalhealth.entity.Patient;
import edu.mtc.finalhealth.exceptions.ConflictException;
import edu.mtc.finalhealth.exceptions.NotFoundException;
import edu.mtc.finalhealth.repository.EncounterRepository;
import edu.mtc.finalhealth.repository.PatientRepository;
import java.util.Optional;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class PatientServiceImplTest {

  @InjectMocks
  private PatientServiceImpl patientService;

  @Mock
  private PatientRepository patientRepository;

  @Mock
  private EncounterRepository encounterRepository;

  private Patient patient;
  private AutoCloseable closeable;

  @BeforeEach
  void setUp() {
    closeable = MockitoAnnotations.openMocks(this);

    patient = new Patient();
    patient.setId(1L);
    patient.setEmail("test@email.com");
  }

  @AfterEach
  void tearDown() throws Exception {
    closeable.close();
  }

  @Test
  void getPatientById_whenExists_thenReturnPatient() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.of(patient));

    Patient result = patientService.getPatientById(1L);

    assertEquals(patient, result);
  }

  @Test
  void getPatientById_whenNotFound_thenThrowException() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.empty());

    assertThrows(
        NotFoundException.class,
        () -> patientService.getPatientById(1L)
    );
  }

  @Test
  void createPatient_whenValid_thenReturnPatient() {
    when(patientRepository.existsByEmail(patient.getEmail()))
        .thenReturn(false);
    when(patientRepository.save(any(Patient.class)))
        .thenReturn(patient);

    Patient result = patientService.createPatient(patient);

    assertEquals(patient, result);
  }

  @Test
  void createPatient_whenEmailAlreadyExists_thenThrowConflict() {
    when(patientRepository.existsByEmail(patient.getEmail()))
        .thenReturn(true);

    assertThrows(
        ConflictException.class,
        () -> patientService.createPatient(patient)
    );
  }

  @Test
  void updatePatient_whenValid_thenReturnUpdatedPatient() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.of(patient));
    when(patientRepository.existsByEmailAndIdNot(patient.getEmail(), 1L))
        .thenReturn(false);
    when(patientRepository.save(any(Patient.class)))
        .thenReturn(patient);

    Patient result = patientService.updatePatient(1L, patient);

    assertEquals(patient, result);
  }

  @Test
  void updatePatient_whenEmailBelongsToAnotherPatient_thenThrowConflict() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.of(patient));
    when(patientRepository.existsByEmailAndIdNot(patient.getEmail(), 1L))
        .thenReturn(true);

    assertThrows(
        ConflictException.class,
        () -> patientService.updatePatient(1L, patient)
    );
  }

  @Test
  void deletePatient_whenNoEncounters_thenDeletePatient() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.of(patient));
    when(encounterRepository.existsByPatient(patient))
        .thenReturn(false);

    patientService.deletePatient(1L);

    verify(patientRepository).delete(patient);
  }

}

