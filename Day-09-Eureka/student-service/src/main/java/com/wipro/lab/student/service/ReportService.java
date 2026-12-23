package com.wipro.lab.student.service;

import com.wipro.lab.student.client.CourseClient;
import com.wipro.lab.student.client.CourseDto;
import com.wipro.lab.student.client.MarksClient;
import com.wipro.lab.student.model.Student;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ReportService {

    private final StudentService studentService;
    private final CourseClient courseClient;
    private final MarksClient marksClient;

    public ReportService(StudentService studentService, CourseClient courseClient, MarksClient marksClient) {
        this.studentService = studentService;
        this.courseClient = courseClient;
        this.marksClient = marksClient;
    }

    public record Line(String course, int score) {
    }

    public record Report(Student student, List<Line> marks) {
    }

    public Report report(Long studentId) {
        Student student = studentService.findById(studentId);
        Map<Long, String> titles = courseClient.getCourses().stream()
                .collect(Collectors.toMap(CourseDto::id, CourseDto::title));
        List<Line> lines = marksClient.getByStudent(studentId).stream()
                .map(m -> new Line(titles.getOrDefault(m.courseId(), "Unknown course"), m.score()))
                .toList();
        return new Report(student, lines);
    }

    public List<CourseDto> availableCourses() {
        return courseClient.getCourses();
    }
}
