package edu.mtc.finalhealth.data;

import edu.mtc.finalhealth.entity.Encounter;
import edu.mtc.finalhealth.entity.Patient;
import edu.mtc.finalhealth.repository.EncounterRepository;
import edu.mtc.finalhealth.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

  @Autowired
  private PatientRepository patientRepository;

  @Autowired
  private EncounterRepository encounterRepository;

  private Patient p1;
  private Patient p2;
  private Patient p3;
  private Patient p4;

  @Override
  public void run(String... args) {
    loadPatients();
    loadEncounters();
  }

  private void loadPatients() {

    p1 = patientRepository.save(new Patient(
        "Last",
        "Module",
        "123-45-6789",
        "last.module@pdf.com",
        "404 Burnout St",
        "Columbia",
        "SC",
        "29201",
        29,
        170,
        65,
        "Self-Insured",
        "Female"
    ));

    p2 = patientRepository.save(new Patient(
        "Very",
        "Tired",
        "987-65-4321",
        "very.tired@pdf.com",
        "16 Deadline Ave",
        "Charleston",
        "SC",
        "29401",
        34,
        180,
        80,
        "BlueCross",
        "Male"
    ));

    p3 = patientRepository.save(new Patient(
        "Almost",
        "Done",
        "555-66-7777",
        "almost.done@pdf.com",
        "99 Capstone Blvd",
        "Greenville",
        "SC",
        "29601",
        28,
        172,
        75,
        "United",
        "Male"
    ));

    // Patient without encounters (for DELETE test)
    p4 = patientRepository.save(new Patient(
        "Delete",
        "Me",
        "111-22-3333",
        "delete.me@pdf.com",
        "12 Empty Table Rd",
        "Rock Hill",
        "SC",
        "29730",
        26,
        165,
        60,
        "Medicaid",
        "Female"
    ));
  }

  private void loadEncounters() {

    encounterRepository.save(new Encounter(
        "Barely awake but still coding",
        "N3W 3C3",
        "New Hospital",
        "123.456.789-00",
        "Z99",
        120.00,
        20.00,
        "Extreme sleep deprivation",
        110,
        130,
        85,
        "2020-08-04",
        p1
    ));

    encounterRepository.save(new Encounter(
        "Follow-up visit",
        "F0L L0W",
        "New Hospital",
        "987.654.321-11",
        "R53",
        90.00,
        15.00,
        "Chronic fatigue",
        98,
        125,
        80,
        "2020-09-10",
        p1
    ));

    encounterRepository.save(new Encounter(
        "Needs vacation",
        "REST 01",
        "New Hospital",
        "555.666.777-22",
        "Z72",
        60.00,
        10.00,
        "Severe exhaustion",
        90,
        120,
        78,
        "2020-10-01",
        p2
    ));

    encounterRepository.save(new Encounter(
        "Capstone complete",
        "PASS 101",
        "New Hospital",
        "222.333.444-55",
        "Z00",
        0.00,
        0.00,
        "Post-graduation relief",
        72,
        120,
        78,
        "2020-11-01",
        p3
    ));
  }
}
