package com.example.demo.runner;

import org.springframework.stereotype.Component;
import org.springframework.boot.CommandLineRunner;

import com.example.demo.model.Student;
import com.example.demo.repository.StudentRepository;
import org.springframework.security.crypto.password.PasswordEncoder;

@Component 
public class AdminRunner implements CommandLineRunner {
    
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminRunner(StudentRepository studentRepository, PasswordEncoder passwordEncoder) {
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Using a runner to always have an active admin account (creating one if it doesn’t exist, or doing nothing otherwise)
    @Override 
    public void run(String... args) {
        if(!studentRepository.existsByEmail("admin@gmail.com")) {
            Student admin = new Student();
            admin.setFirst_name("Admin");
            admin.setLast_name("Admin");
            admin.setAge(20);
            admin.setEmail("admin@gmail.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ADMIN");
            studentRepository.save(admin);
        }
    }
}
