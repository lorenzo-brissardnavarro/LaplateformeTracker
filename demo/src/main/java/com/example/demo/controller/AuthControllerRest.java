package com.example.demo.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

import com.example.demo.dto.StudentDTO;
import com.example.demo.dto.StudentLoginDTO;
import com.example.demo.dto.StudentResponseDTO;
import com.example.demo.service.AuthService;

@RestController
@RequestMapping("api/auth")
public class AuthControllerRest {
    
    private final AuthService authService;
    private final AuthenticationManager authenticationManager;
    private final SecurityContextRepository securityContextRepository = new HttpSessionSecurityContextRepository();
    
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
    public ResponseEntity<StudentResponseDTO> loginStudent(@Valid @RequestBody StudentLoginDTO studentLoginDTO, StudentResponseDTO studentResponseDTO, HttpServletRequest request, HttpServletResponse response) {
        try {
            Authentication auth = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(studentLoginDTO.getEmail(), studentLoginDTO.getPassword()));
            SecurityContext context = SecurityContextHolder.createEmptyContext();
            context.setAuthentication(auth);
            SecurityContextHolder.setContext(context);
            securityContextRepository.saveContext(context, request, response);
            studentResponseDTO.setMessage("Connexion réussie !");
            studentResponseDTO.setRole(auth.getAuthorities().iterator().next().getAuthority());
            return ResponseEntity.ok(studentResponseDTO);
        } catch (AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(studentResponseDTO);
        }
    }

    
}
