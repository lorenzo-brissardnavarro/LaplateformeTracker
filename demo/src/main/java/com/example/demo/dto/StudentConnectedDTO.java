package com.example.demo.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class StudentConnectedDTO {

    @NotBlank(message = "Le prénom est obligatoire")
    private String first_name;

    @NotBlank(message = "Le nom est obligatoire")
    private String last_name;

    @Min(value = 15, message = "L'âge minimum est de 15 ans")
    @Max(value = 50, message = "L'âge maximum est de 50 ans")
    @NotNull(message = "Vous devez renseigner votre âge")
    private Integer age;

    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "Adresse mail invalide")
    private String email;

    // Empty constructor
    public StudentConnectedDTO() {
    }

    // Constructor with parameters
    public StudentConnectedDTO(String first_name, String last_name, Integer age, String email) {
        this.first_name = first_name;
        this.last_name = last_name;
        this.age = age;
        this.email = email;
    }


    // Getters and Setters

    public String getFirst_name() {
        return first_name;
    }

    public void setFirst_name(String first_name) {
        this.first_name = first_name;
    }

    public String getLast_name() {
        return last_name;
    }

    public void setLast_name(String last_name) {
        this.last_name = last_name;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}
