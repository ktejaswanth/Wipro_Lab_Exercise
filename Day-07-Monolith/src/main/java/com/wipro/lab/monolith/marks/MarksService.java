package com.wipro.lab.monolith.marks;

import com.wipro.lab.monolith.course.CourseService;
import com.wipro.lab.monolith.student.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository repository;
    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(MarksRepository repository, StudentService studentService, CourseService courseService) {
        this.repository = repository;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    public List<Marks> findAll() {
        return repository.findAll();
    }

    public Marks findById(Long id) {
        return repository.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks not found"));
    }

    public Marks save(Marks marks) {
        studentService.findById(marks.getStudentId());
        courseService.findById(marks.getCourseId());
        return repository.save(marks);
    }

    public List<Marks> findByStudent(Long studentId) {
        studentService.findById(studentId);
        return repository.findByStudentId(studentId);
    }
}
