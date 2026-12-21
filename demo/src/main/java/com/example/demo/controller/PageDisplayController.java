package com.example.demo.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;


@Controller
public class PageDisplayController {

    // Redirect the root URL to the registration page
    @GetMapping("/")
    public String home() {
        return "redirect:/login";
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

    // Display the grades page
    @GetMapping("/grades")
    public String showGradesPage() {
        return "grades";
    }

    // Display the 404 error page
    @GetMapping("/404")
    public String show404Page() {
        return "error/404";
    }
    
}
