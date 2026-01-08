package edu.mtc.finalhealth.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "encounters")
public class Encounter {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String notes;

  @NotBlank
  @Pattern(regexp = "[A-Z]\\d[A-Z] \\d[A-Z]\\d")
  private String visitCode;

  @NotBlank
  private String provider;

  @NotBlank
  @Pattern(regexp = "\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}")
  private String billingCode;

  @NotBlank
  @Pattern(regexp = "[A-Z]\\d{2}")
  private String icd10;

  @NotNull
  @Positive
  private Double totalCost;

  @NotNull
  @PositiveOrZero
  private Double copay;

  @NotBlank
  private String chiefComplaint;

  @Positive
  private Integer pulse;

  @Positive
  private Integer systolic;

  @Positive
  private Integer diastolic;

  @NotBlank
  @Pattern(regexp = "\\d{4}-\\d{2}-\\d{2}")
  private String date;

  @ManyToOne
  @JoinColumn(name = "patient_id", nullable = false)
  private Patient patient;

  public Encounter() {
  }

  public Encounter(
      String notes,
      String visitCode,
      String provider,
      String billingCode,
      String icd10,
      Double totalCost,
      Double copay,
      String chiefComplaint,
      Integer pulse,
      Integer systolic,
      Integer diastolic,
      String date,
      Patient patient
  ) {
    this.notes = notes;
    this.visitCode = visitCode;
    this.provider = provider;
    this.billingCode = billingCode;
    this.icd10 = icd10;
    this.totalCost = totalCost;
    this.copay = copay;
    this.chiefComplaint = chiefComplaint;
    this.pulse = pulse;
    this.systolic = systolic;
    this.diastolic = diastolic;
    this.date = date;
    this.patient = patient;
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getNotes() {
    return notes;
  }

  public void setNotes(String notes) {
    this.notes = notes;
  }

  public @NotBlank @Pattern(regexp = "[A-Z]\\d[A-Z] \\d[A-Z]\\d") String getVisitCode() {
    return visitCode;
  }

  public void setVisitCode(
      @NotBlank @Pattern(regexp = "[A-Z]\\d[A-Z] \\d[A-Z]\\d") String visitCode) {
    this.visitCode = visitCode;
  }

  public @NotBlank String getProvider() {
    return provider;
  }

  public void setProvider(@NotBlank String provider) {
    this.provider = provider;
  }

  public @NotBlank @Pattern(regexp = "\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}") String getBillingCode() {
    return billingCode;
  }

  public void setBillingCode(
      @NotBlank @Pattern(regexp = "\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}") String billingCode) {
    this.billingCode = billingCode;
  }

  public @NotBlank @Pattern(regexp = "[A-Z]\\d{2}") String getIcd10() {
    return icd10;
  }

  public void setIcd10(@NotBlank @Pattern(regexp = "[A-Z]\\d{2}") String icd10) {
    this.icd10 = icd10;
  }

  public @NotNull @Positive Double getTotalCost() {
    return totalCost;
  }

  public void setTotalCost(@NotNull @Positive Double totalCost) {
    this.totalCost = totalCost;
  }

  public @NotNull @PositiveOrZero Double getCopay() {
    return copay;
  }

  public void setCopay(@NotNull @PositiveOrZero Double copay) {
    this.copay = copay;
  }

  public @NotBlank String getChiefComplaint() {
    return chiefComplaint;
  }

  public void setChiefComplaint(@NotBlank String chiefComplaint) {
    this.chiefComplaint = chiefComplaint;
  }

  public @Positive Integer getPulse() {
    return pulse;
  }

  public void setPulse(@Positive Integer pulse) {
    this.pulse = pulse;
  }

  public @Positive Integer getSystolic() {
    return systolic;
  }

  public void setSystolic(@Positive Integer systolic) {
    this.systolic = systolic;
  }

  public @Positive Integer getDiastolic() {
    return diastolic;
  }

  public void setDiastolic(@Positive Integer diastolic) {
    this.diastolic = diastolic;
  }

  public @NotBlank @Pattern(regexp = "\\d{4}-\\d{2}-\\d{2}") String getDate() {
    return date;
  }

  public void setDate(@NotBlank @Pattern(regexp = "\\d{4}-\\d{2}-\\d{2}") String date) {
    this.date = date;
  }

  public Patient getPatient() {
    return patient;
  }

  public void setPatient(Patient patient) {
    this.patient = patient;
  }
}
