package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;

public class StudentResponseDTO {
    @NotBlank(message = "Le message est obligatoire")
    private String message;

    @NotBlank(message = "Le role est obligatoire")
    private String role;

    // Empty constructor
    public StudentResponseDTO() {
    }

    // Constructor with parameters
    public StudentResponseDTO(String message, String role) {
        this.message = message;
        this.role = role;
    }

    // Getters and Setters

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
