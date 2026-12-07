package com.example.demo.controller;
import com.example.demo.model.Student;
import java.util.List;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.demo.service.StudentService;
import org.springframework.web.bind.annotation.GetMapping;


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
    
}
