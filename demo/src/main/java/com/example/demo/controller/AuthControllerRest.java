package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;

import com.example.demo.dto.StudentDTO;
import com.example.demo.dto.StudentLoginDTO;
import com.example.demo.service.AuthService;

@RestController
@RequestMapping("api/auth")
public class AuthControllerRest {
    
    private final AuthService authService;
    private final AuthenticationManager authenticationManager;

    public AuthControllerRest(AuthService authService, AuthenticationManager authenticationManager) {
        this.authService = authService;
        this.authenticationManager = authenticationManager;
    }

    @PostMapping("/register")
    public String registerStudent(@Valid @RequestBody StudentDTO studentDTO) {
        authService.registerStudent(studentDTO);
        return "Inscription réussie !";
    }

    @PostMapping("/login")
    public ResponseEntity<String> loginStudent(@Valid @RequestBody StudentLoginDTO studentLoginDTO) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(studentLoginDTO.getEmail(), studentLoginDTO.getPassword()));
        return ResponseEntity.ok("Connexion réussie !");
    }
}
