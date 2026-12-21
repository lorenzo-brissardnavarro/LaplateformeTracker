package com.example.demo.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {
    
    // intercepts exceptions thrown when a student being searched for does not exist in the database. 
    @ExceptionHandler(StudentNotFoundException.class)
    public ResponseEntity<Error> handleStudentNotFound(StudentNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new Error(404, ex.getMessage()));
    }

    // intercepts exceptions thrown when a note being searched for does not exist.
    @ExceptionHandler(GradeNotFoundException.class)
    public ResponseEntity<Error> handleGradeNotFound(GradeNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new Error(404, ex.getMessage()));
    }

    // intercepts validation errors triggered by DTO validation annotations (@NotBlank, @Min or @Email)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Error> handleValidationErrors(MethodArgumentNotValidException ex) {
        String message = ex.getBindingResult().getFieldErrors().get(0).getDefaultMessage();
        return ResponseEntity.badRequest().body(new Error(400, message));
    }

    // intercepts all other exceptions not handled by the previous handlers
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Error> handleGlobalException(Exception ex) {
        Error error = new Error(500, "Une erreur est survenue");
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body((error));
    }
}
