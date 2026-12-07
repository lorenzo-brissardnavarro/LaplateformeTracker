package com.example.demo.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;


@Controller
public class AuthController {

    // Redirect the root URL to the registration page
    @GetMapping("/")
    public String home() {
        return "redirect:/register";
    }
    
    // Display the registration page
    @GetMapping("/register")
    public String showRegistrationPage(Model model) {
        return "register";
    }

    // Display the login page
    @GetMapping("/login")
    public String showLoginPage() {
        return "login";
    }

    // Display the intranet page
    @GetMapping("/intranet")
    public String showIntranetPage() {
        return "intranet";
    }

    // Display the admin page
    @GetMapping("/admin")
    public String showAdminPage() {
        return "admin";
    }
    
}
