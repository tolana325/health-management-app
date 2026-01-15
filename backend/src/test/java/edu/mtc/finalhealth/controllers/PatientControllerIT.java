package edu.mtc.finalhealth.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import edu.mtc.finalhealth.entity.Patient;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class PatientControllerIT {

  @Autowired
  private MockMvc mockMvc;

  @Autowired
  private ObjectMapper objectMapper;

  private Patient buildPatient(String email, String ssn) {
    return new Patient(
        "Test",
        "User",
        ssn,
        email,
        "123 Main St",
        "Columbia",
        "SC",
        "29201",
        30,
        170,
        65,
        "Self",
        "Female"
    );
  }

  @Test
  void createPatient_then201() throws Exception {
    mockMvc.perform(post("/patients")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(
                buildPatient("it1@test.com", "999-11-2222"))))
        .andExpect(status().isCreated());
  }

  @Test
  void createPatient_duplicateEmail_then409() throws Exception {
    Patient p = buildPatient("dup@test.com", "888-11-2222");

    mockMvc.perform(post("/patients")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(p)))
        .andExpect(status().isCreated());

    mockMvc.perform(post("/patients")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(
                buildPatient("dup@test.com", "777-11-2222"))))
        .andExpect(status().isConflict());
  }

  @Test
  void getAllPatients_then200() throws Exception {
    // create one patient so list is not empty
    mockMvc.perform(post("/patients")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(
                buildPatient("list@test.com", "444-11-3333"))))
        .andExpect(status().isCreated());

    mockMvc.perform(get("/patients"))
        .andExpect(status().isOk())
        .andExpect(content().contentType(MediaType.APPLICATION_JSON))
        .andExpect(jsonPath("$").isArray())
        .andExpect(jsonPath("$.length()").value(org.hamcrest.Matchers.greaterThanOrEqualTo(1)));
  }

  @Test
  void getPatientById_then200() throws Exception {
    String response = mockMvc.perform(post("/patients")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(
                buildPatient("it2@test.com", "666-11-2222"))))
        .andReturn().getResponse().getContentAsString();

    Patient saved = objectMapper.readValue(response, Patient.class);

    mockMvc.perform(get("/patients/" + saved.getId()))
        .andExpect(status().isOk());
  }

  @Test
  void getPatientById_notFound_then404() throws Exception {
    mockMvc.perform(get("/patients/999999"))
        .andExpect(status().isNotFound());
  }

  @Test
  void updatePatient_then200() throws Exception {
    String response = mockMvc.perform(post("/patients")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(
                buildPatient("it3@test.com", "555-11-2222"))))
        .andReturn().getResponse().getContentAsString();

    Patient saved = objectMapper.readValue(response, Patient.class);
    saved.setCity("Updated City");

    mockMvc.perform(put("/patients/" + saved.getId())
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(saved)))
        .andExpect(status().isOk());
  }

  @Test
  void deletePatient_then204() throws Exception {
    // p4 already exists from DataLoader and has no encounters
    mockMvc.perform(delete("/patients/4"))
        .andExpect(status().isNoContent());
  }
}

