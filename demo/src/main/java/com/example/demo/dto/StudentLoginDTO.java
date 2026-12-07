package com.example.demo.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class StudentLoginDTO {

    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "Adresse mail invalide")
    private String email;

    @NotBlank(message = "Le mot de passe est obligatoire")
    private String password;

    // Empty constructor
    public StudentLoginDTO() {
    }

    // Constructor with parameters
    public StudentLoginDTO(String email, String password) {
        this.email = email;
        this.password = password;
    }


    // Getters and Setters

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
