package edu.mtc.finalhealth.repository;

import edu.mtc.finalhealth.entity.Encounter;
import edu.mtc.finalhealth.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EncounterRepository extends JpaRepository<Encounter, Long> {

  boolean existsByPatient(Patient patient);

  List<Encounter> findByPatient(Patient patient);
}
