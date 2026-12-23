package com.wipro.lab.student.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "A student record")
@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Generated id", accessMode = Schema.AccessMode.READ_ONLY, example = "1")
    private Long studentId;

    @NotBlank(message = "Student name cannot be empty")
    @Column(nullable = false)
    @Schema(example = "Anil Kumar")
    private String studentName;

    @Schema(example = "CSE")
    private String department;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    @Column(unique = true)
    @Schema(example = "anil@example.com")
    private String email;

    @DecimalMin(value = "0", message = "Marks must be at least 0")
    @DecimalMax(value = "100", message = "Marks cannot be more than 100")
    @Schema(example = "82")
    private double marks;

    public Student() {
    }

    public Student(String studentName, String department, String email, double marks) {
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public double getMarks() { return marks; }
    public void setMarks(double marks) { this.marks = marks; }
}
