package com.wipro.lab.student.exception;

public class InvalidMarksException extends RuntimeException {

    public InvalidMarksException(double marks) {
        super("Marks must be between 0 and 100, but was " + marks);
    }
}
