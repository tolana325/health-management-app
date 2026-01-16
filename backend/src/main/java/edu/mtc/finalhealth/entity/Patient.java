package edu.mtc.finalhealth.entity;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "patients")
public class Patient {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @NotBlank
  private String firstName;

  @NotBlank
  private String lastName;

  @NotBlank
  @Pattern(regexp = "\\d{3}-\\d{2}-\\d{4}")
  private String ssn;

  @NotBlank
  @Email
  @Pattern(
      regexp = "^[A-Za-z0-9._%+-]+@[A-Za-z]+\\.[A-Za-z]+$",
      message = "Email must match format A*@L*.L*"
  )
  @Column(unique = true)
  private String email;

  @NotBlank
  private String street;

  @NotBlank
  private String city;

  @NotBlank
  @Pattern(regexp = "[A-Z]{2}")
  private String state;

  @NotBlank
  @Pattern(regexp = "\\d{5}(-\\d{4})?")
  @JsonProperty("postal")
  @JsonAlias({"zip", "zipCode"})
  private String zipCode;

  @NotNull
  @Min(0)
  private Integer age;

  @NotNull
  @Positive
  private Integer height;

  @NotNull
  @Positive
  private Integer weight;

  @NotBlank
  private String insurance;

  @NotBlank
  private String gender;


  public Patient() {
  }

  public Patient(
      String firstName,
      String lastName,
      String ssn,
      String email,
      String street,
      String city,
      String state,
      String zipCode,
      Integer age,
      Integer height,
      Integer weight,
      String insurance,
      String gender
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.ssn = ssn;
    this.email = email;
    this.street = street;
    this.city = city;
    this.state = state;
    this.zipCode = zipCode;
    this.age = age;
    this.height = height;
    this.weight = weight;
    this.insurance = insurance;
    this.gender = gender;
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getFirstName() {
    return firstName;
  }

  public void setFirstName(String firstName) {
    this.firstName = firstName;
  }

  public String getLastName() {
    return lastName;
  }

  public void setLastName(String lastName) {
    this.lastName = lastName;
  }

  public String getSsn() {
    return ssn;
  }

  public void setSsn(String ssn) {
    this.ssn = ssn;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public String getStreet() {
    return street;
  }

  public void setStreet(String street) {
    this.street = street;
  }

  public String getCity() {
    return city;
  }

  public void setCity(String city) {
    this.city = city;
  }

  public String getState() {
    return state;
  }

  public void setState(String state) {
    this.state = state;
  }

  public String getZipCode() {
    return zipCode;
  }

  public void setZipCode(String zipCode) {
    this.zipCode = zipCode;
  }

  public Integer getAge() {
    return age;
  }

  public void setAge(Integer age) {
    this.age = age;
  }

  public Integer getHeight() {
    return height;
  }

  public void setHeight(Integer height) {
    this.height = height;
  }

  public Integer getWeight() {
    return weight;
  }

  public void setWeight(Integer weight) {
    this.weight = weight;
  }

  public String getInsurance() {
    return insurance;
  }

  public void setInsurance(String insurance) {
    this.insurance = insurance;
  }

  public String getGender() {
    return gender;
  }

  public void setGender(String gender) {
    this.gender = gender;
  }

  public void updateFrom(Patient patient) {
    this.firstName = patient.firstName;
    this.lastName = patient.lastName;
    this.ssn = patient.ssn;
    this.email = patient.email;
    this.street = patient.street;
    this.city = patient.city;
    this.state = patient.state;
    this.zipCode = patient.zipCode;
    this.age = patient.age;
    this.height = patient.height;
    this.weight = patient.weight;
    this.insurance = patient.insurance;
    this.gender = patient.gender;
  }

}
