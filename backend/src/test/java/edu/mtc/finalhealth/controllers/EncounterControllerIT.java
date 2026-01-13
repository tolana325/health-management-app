package edu.mtc.finalhealth.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import edu.mtc.finalhealth.entity.Encounter;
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
class EncounterControllerIT {

  @Autowired
  private MockMvc mockMvc;

  @Autowired
  private ObjectMapper objectMapper;

  private Encounter buildEncounter() {
    Encounter e = new Encounter();
    e.setNotes("Integration test");
    e.setVisitCode("A1B 2C3");
    e.setProvider("Test Hospital");
    e.setBillingCode("123.456.789-00");
    e.setIcd10("Z99");
    e.setTotalCost(100.0);
    e.setCopay(20.0);
    e.setChiefComplaint("Test complaint");
    e.setPulse(80);
    e.setSystolic(120);
    e.setDiastolic(80);
    e.setDate("2020-12-01");
    return e;
  }

  @Test
  void createEncounter_then201() throws Exception {
    mockMvc.perform(post("/patients/1/encounters")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(buildEncounter())))
        .andExpect(status().isCreated());
  }

  @Test
  void getEncountersByPatient_then200() throws Exception {
    mockMvc.perform(get("/patients/1/encounters"))
        .andExpect(status().isOk());
  }

  @Test
  void getEncounterById_then200() throws Exception {
    String response = mockMvc.perform(post("/patients/1/encounters")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(buildEncounter())))
        .andReturn().getResponse().getContentAsString();

    Encounter saved = objectMapper.readValue(response, Encounter.class);

    mockMvc.perform(get("/patients/1/encounters/" + saved.getId()))
        .andExpect(status().isOk());
  }

  @Test
  void updateEncounter_then200() throws Exception {
    String response = mockMvc.perform(post("/patients/1/encounters")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(buildEncounter())))
        .andReturn().getResponse().getContentAsString();

    Encounter saved = objectMapper.readValue(response, Encounter.class);
    saved.setProvider("Updated Provider");

    mockMvc.perform(put("/patients/1/encounters/" + saved.getId())
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(saved)))
        .andExpect(status().isOk());
  }
}

