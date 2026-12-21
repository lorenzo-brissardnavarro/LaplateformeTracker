package com.example.demo.exception;

// a custom exception to indicate that a student being searched for does not exist in the database
public class StudentNotFoundException extends RuntimeException {
    
    public StudentNotFoundException(String message) {
        super(message);
    }
}
