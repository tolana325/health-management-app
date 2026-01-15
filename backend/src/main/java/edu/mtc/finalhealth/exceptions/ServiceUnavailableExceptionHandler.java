package edu.mtc.finalhealth.exceptions;

public class ServiceUnavailableExceptionHandler extends RuntimeException {
  public ServiceUnavailableExceptionHandler(String message) {
    super(message);
  }
}
