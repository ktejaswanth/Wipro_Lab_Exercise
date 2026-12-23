package com.wipro.lab.marks.event;

public record StudentRegisteredEvent(Long studentId, String studentName, String email, String department) {
}
