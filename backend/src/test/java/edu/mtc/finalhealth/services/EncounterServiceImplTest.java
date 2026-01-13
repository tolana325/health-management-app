package edu.mtc.finalhealth.services;

import edu.mtc.finalhealth.service.EncounterServiceImpl;
import edu.mtc.finalhealth.entity.Encounter;
import edu.mtc.finalhealth.entity.Patient;
import edu.mtc.finalhealth.exceptions.NotFoundException;
import edu.mtc.finalhealth.repository.EncounterRepository;
import edu.mtc.finalhealth.repository.PatientRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class EncounterServiceImplTest {

  @InjectMocks
  private EncounterServiceImpl encounterService;

  @Mock
  private EncounterRepository encounterRepository;

  @Mock
  private PatientRepository patientRepository;

  private Patient patient;
  private Encounter encounter;

  @BeforeEach
  void setUp() {
    MockitoAnnotations.openMocks(this);

    patient = new Patient();
    patient.setId(1L);

    encounter = new Encounter();
    encounter.setId(1L);
    encounter.setPatient(patient);
  }

  // ===== createEncounter =====

  @Test
  void createEncounter_whenValid_thenReturnEncounter() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.of(patient));
    when(encounterRepository.save(any(Encounter.class)))
        .thenReturn(encounter);

    Encounter result = encounterService.createEncounter(1L, encounter);

    assertEquals(encounter, result);
  }

  @Test
  void createEncounter_whenPatientNotFound_thenThrowNotFound() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.empty());

    assertThrows(
        NotFoundException.class,
        () -> encounterService.createEncounter(1L, encounter)
    );
  }

  // ===== getEncountersByPatient =====

  @Test
  void getEncountersByPatient_whenPatientExists_thenReturnList() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.of(patient));
    when(encounterRepository.findByPatient(patient))
        .thenReturn(List.of(encounter));

    List<Encounter> result =
        encounterService.getEncountersByPatient(1L);

    assertEquals(1, result.size());
  }

  @Test
  void getEncountersByPatient_whenPatientNotFound_thenThrowNotFound() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.empty());

    assertThrows(
        NotFoundException.class,
        () -> encounterService.getEncountersByPatient(1L)
    );
  }

  // ===== getEncounterById =====

  @Test
  void getEncounterById_whenExists_thenReturnEncounter() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.of(patient));
    when(encounterRepository.findById(1L))
        .thenReturn(Optional.of(encounter));

    Encounter result =
        encounterService.getEncounterById(1L, 1L);

    assertEquals(encounter, result);
  }

  // ===== updateEncounter =====

  @Test
  void updateEncounter_whenValid_thenReturnUpdatedEncounter() {
    when(patientRepository.findById(1L))
        .thenReturn(Optional.of(patient));
    when(encounterRepository.findById(1L))
        .thenReturn(Optional.of(encounter));
    when(encounterRepository.save(any(Encounter.class)))
        .thenReturn(encounter);

    Encounter result =
        encounterService.updateEncounter(1L, 1L, encounter);

    assertEquals(encounter, result);
  }
}

