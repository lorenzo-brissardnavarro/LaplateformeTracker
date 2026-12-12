package com.example.demo.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PathVariable;
import com.example.demo.service.GradeService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;

import com.example.demo.model.Grade;
import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.RequestBody;
import com.example.demo.dto.GradeDTO;
import com.example.demo.dto.GradeUpdateDTO;


@RestController
@RequestMapping("api/grades")
public class GradeControllerRest {
    
    private final GradeService gradeService;

    public GradeControllerRest(GradeService gradeService) {
        this.gradeService = gradeService;
    }

    // To retrieve a student’s grades from their ID
    @GetMapping("/{id}")
    public List<Grade> getGradesByStudentId(@PathVariable Long id) {
        return gradeService.getGradesByStudentId(id);
    }

    // To add a new note
    @PostMapping("/add")
    public String addGrade(@Valid @RequestBody GradeDTO gradeDTO) {
        gradeService.addGrade(gradeDTO);
        return "Note ajoutée avec succès !";
    }

    // To update a note using its ID
    @PutMapping("/update/{id}")
    public String putGrade(@PathVariable Long id, @Valid @RequestBody GradeUpdateDTO gradeUpdateDTO) {
        gradeService.updateGrade(id, gradeUpdateDTO);
        return "Note mise à jour avec succès";
    }

    // To delete a note using its ID
    @DeleteMapping("/delete/{id}")
    public String deleteGrade(@PathVariable Long id) {
        gradeService.deleteById(id);
        return "Note supprimé avec succès";
    }
    
    // To retrieve the grades of the student currently logged in during the session
    @GetMapping("/myGrades")
    public List<Grade> getMyGrades(Authentication authentication) {
        return gradeService.getGradesByStudentEmail(authentication.getName());
    }

    // To calculate a student's average grades based on their ID
    @GetMapping("/{id}/avg")
    public Double findAverageByStudentId(@PathVariable Long id) {
        return gradeService.findAverageByStudentId(id);
    }

    // To calculate the average grades of the student currently logged in during the session
    @GetMapping("/myAvg")
    public Double getMyAvg(Authentication authentication) {
        return gradeService.getMyAvg(authentication.getName());
    }
    
}
