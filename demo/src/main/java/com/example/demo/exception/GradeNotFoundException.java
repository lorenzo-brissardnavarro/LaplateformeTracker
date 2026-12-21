package com.example.demo.exception;

// a custom exception to indicate that the note being searched for does not exist in the database
public class GradeNotFoundException extends RuntimeException {

    public GradeNotFoundException(String message) {
        super(message);
    }
}
