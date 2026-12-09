package com.example.demo.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class GradeUpdateDTO {
    @NotBlank(message = "Le sujet est obligatoire")
    private String subject;

    @Min(value = 0, message = "La note minimum est de 0")
    @Max(value = 20, message = "La note maximum est de 20")
    @NotNull(message = "Vous devez renseigner votre note")
    private float value;

    // Empty constructor
    public GradeUpdateDTO() {
    }

    // Constructor with parameters
    public GradeUpdateDTO(String subject, float value) {
        this.subject = subject;
        this.value = value;
    }

    // Getters and Setters
    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public float getValue() {
        return value;
    }

    public void setValue(float value) {
        this.value = value;
    }
}
