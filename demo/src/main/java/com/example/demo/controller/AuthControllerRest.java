package com.example.demo.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;

import com.example.demo.dto.StudentDTO;
import com.example.demo.service.AuthService;

@RestController
@RequestMapping("api/auth")
public class AuthControllerRest {
    
    private final AuthService authService;

    public AuthControllerRest(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public String registerStudent(@Valid @RequestBody StudentDTO studentDTO) {
        authService.registerStudent(studentDTO);
        return "Inscription réussie !";
    }
}
