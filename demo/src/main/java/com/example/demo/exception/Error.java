package com.example.demo.exception;


// Our standard error format handled by Java, containing the error code and an explanatory message
public class Error {
    
    private int code;
    private String message;

    // Empty constructor
    public Error() {
    }

    // Constructor with parameters
    public Error(int code, String message) {
        this.code = code;
        this.message = message;
    }

    // Getters and Setters
    public int getCode() {
        return code;
    }

    public void setCode(int code) {
        this.code = code;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }


}
