package com.wipro.lab.student.event;

public record StudentRegisteredEvent(Long studentId, String studentName, String email, String department) {
}
