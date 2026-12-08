package com.example.demo.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PathVariable;
import com.example.demo.service.GradeService;
import org.springframework.web.bind.annotation.GetMapping;

import com.example.demo.model.Grade;
import java.util.List;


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
    
}
