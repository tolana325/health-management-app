package edu.mtc.finalhealth.repository;

import edu.mtc.finalhealth.entity.Encounter;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EncounterRepository extends JpaRepository<Encounter, Long> {

}
