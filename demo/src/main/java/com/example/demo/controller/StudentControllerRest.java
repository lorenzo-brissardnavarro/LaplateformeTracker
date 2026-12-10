package com.example.demo.controller;
import com.example.demo.model.Student;
import java.util.List;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.demo.service.StudentService;

import jakarta.validation.Valid;

import com.example.demo.dto.StudentConnectedDTO;
import com.example.demo.dto.StudentDTO;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;



@RestController
@RequestMapping("api/students")
public class StudentControllerRest {
    
    private final StudentService studentService;

    public StudentControllerRest(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping("/all")
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @PostMapping("/add")
    public String addStudent(@Valid @RequestBody StudentDTO studentDTO) {
        studentService.addStudent(studentDTO);
        return "Étudiant ajouté avec succès";
    }

    @PutMapping("/update/{id}")
    public String putStudent(@PathVariable Long id, @Valid @RequestBody StudentConnectedDTO studentConnectedDTO) {
        studentService.updateStudent(id, studentConnectedDTO);
        return "Informations mises à jour";
    }

    @DeleteMapping("/delete/{id}")
    public String deleteStudent(@PathVariable Long id) {
        studentService.deleteById(id);
        return "Étudiant supprimé avec succès";
    }

    @GetMapping("/me")
    public StudentConnectedDTO getConnectedStudent(Authentication authentication) {
        return studentService.getConnectedStudent(authentication.getName());
    }

}
