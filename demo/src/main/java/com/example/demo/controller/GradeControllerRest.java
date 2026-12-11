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

    @GetMapping("/{id}")
    public List<Grade> getGradesByStudentId(@PathVariable Long id) {
        return gradeService.getGradesByStudentId(id);
    }

    @PostMapping("/add")
    public String addGrade(@Valid @RequestBody GradeDTO gradeDTO) {
        gradeService.addGrade(gradeDTO);
        return "Note ajoutée avec succès !";
    }

    @PutMapping("/update/{id}")
    public String putGrade(@PathVariable Long id, @Valid @RequestBody GradeUpdateDTO gradeUpdateDTO) {
        gradeService.updateGrade(id, gradeUpdateDTO);
        return "Note mise à jour avec succès";
    }

    @DeleteMapping("/delete/{id}")
    public String deleteGrade(@PathVariable Long id) {
        gradeService.deleteById(id);
        return "Note supprimé avec succès";
    }
    
    @GetMapping("/myGrades")
    public List<Grade> getMyGrades(Authentication authentication) {
        return gradeService.getGradesByStudentEmail(authentication.getName());
    }

    @GetMapping("/{id}/avg")
    public Double findAverageByStudentId(@PathVariable Long id) {
        return gradeService.findAverageByStudentId(id);
    }

    @GetMapping("/myAvg")
    public Double getMyAvg(Authentication authentication) {
        return gradeService.getMyAvg(authentication.getName());
    }
    
}
