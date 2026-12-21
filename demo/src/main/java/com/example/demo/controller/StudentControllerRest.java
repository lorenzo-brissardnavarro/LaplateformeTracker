package com.example.demo.controller;
import com.example.demo.model.Student;
import com.example.demo.model.Grade;

import java.io.IOException;
import java.util.List;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.service.GradeService;
import com.example.demo.service.PdfService;
import com.example.demo.service.StudentService;
import com.lowagie.text.DocumentException;

import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

import com.example.demo.dto.StudentConnectedDTO;
import com.example.demo.dto.StudentDTO;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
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
    private final GradeService gradeService;
    private final PdfService pdfService;

    public StudentControllerRest(StudentService studentService, GradeService gradeService, PdfService pdfService) {
        this.studentService = studentService;
        this.gradeService = gradeService;
        this.pdfService = pdfService;
    }

    // To retrieve the list of all students 
    @GetMapping("/all")
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    // To add a new student
    @PostMapping("/add")
    public String addStudent(@Valid @RequestBody StudentDTO studentDTO) {
        studentService.addStudent(studentDTO);
        return "Étudiant ajouté avec succès";
    }

    // To update a student’s details using their ID
    @PutMapping("/update/{id}")
    public String putStudent(@PathVariable Long id, @Valid @RequestBody StudentConnectedDTO studentConnectedDTO) {
        studentService.updateStudent(id, studentConnectedDTO);
        return "Informations mises à jour";
    }

    // To remove a student using their ID
    @DeleteMapping("/delete/{id}")
    public String deleteStudent(@PathVariable Long id) {
        studentService.deleteById(id);
        return "Étudiant supprimé avec succès";
    }

    // To retrieve the details of the student currently logged in
    @GetMapping("/me")
    public StudentConnectedDTO getConnectedStudent(Authentication authentication) {
        return studentService.getConnectedStudent(authentication.getName());
    }

    // To handle the transfer of the information to be displayed in the PDF file
    @GetMapping("/pdf")
    public void exportPDF(Authentication authentication, HttpServletResponse response) throws IOException, DocumentException {
        Student student = studentService.findByEmail(authentication.getName());
        List<Grade> grades = gradeService.getGradesByStudentEmail(authentication.getName());
        Double average = gradeService.getMyAvg(authentication.getName());

        response.setContentType("application/pdf");
        response.setHeader("Content-Disposition", "attachment; filename=bulletin.pdf");
        pdfService.studentReport(response, student, grades, average);
    }

    // To retrieve a list of all students using the pagination system built into Spring Boot
    @GetMapping("/all-pagination")
    public Page<Student> getAllStudents(@PageableDefault(size = 5) Pageable pageable) {
        return studentService.getAllStudents(pageable);
    }

    @GetMapping("/check/{id}")
    public void checkStudentExists(@PathVariable Long id) {
        studentService.checkStudentExists(id);
    }

}
