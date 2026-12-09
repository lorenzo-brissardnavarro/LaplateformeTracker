package com.example.demo.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class GradeDTO {
    @NotBlank(message = "Le sujet est obligatoire")
    private String subject;

    @Min(value = 0, message = "La note minimum est de 0")
    @Max(value = 20, message = "La note maximum est de 20")
    @NotNull(message = "Vous devez renseigner votre note")
    private float value;

    @NotNull(message = "Vous devez renseigner l'ID de l'étudiant")
    private Long student_id;

    // Empty constructor
    public GradeDTO() {
    }

    // Constructor with parameters
    public GradeDTO(String subject, float value, Long student_id) {
        this.subject = subject;
        this.value = value;
        this.student_id = student_id;
    }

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

    public Long getStudentId() {
        return student_id;
    }

    public void setStudentId(Long student_id) {
        this.student_id = student_id;
    }
}
