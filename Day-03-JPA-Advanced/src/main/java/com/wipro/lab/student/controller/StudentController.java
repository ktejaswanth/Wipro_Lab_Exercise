package com.wipro.lab.student.controller;

import com.wipro.lab.student.dto.DepartmentSummary;
import com.wipro.lab.student.dto.StudentRequest;
import com.wipro.lab.student.model.Course;
import com.wipro.lab.student.model.Department;
import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.service.StudentService;
import org.springframework.data.domain.Page;
import org.springframework.data.web.PagedModel;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    // e.g. /students?page=0&size=3&sortBy=marks&direction=desc
    @GetMapping("/students")
    public PagedModel<Student> getPage(@RequestParam(defaultValue = "0") int page,
                                       @RequestParam(defaultValue = "5") int size,
                                       @RequestParam(defaultValue = "studentId") String sortBy,
                                       @RequestParam(defaultValue = "asc") String direction) {
        Page<Student> result = service.findPage(page, size, sortBy, direction);
        return new PagedModel<>(result);
    }

    @GetMapping("/students/department/{name}")
    public List<Student> byDepartment(@PathVariable String name) {
        return service.findByDepartment(name);
    }

    @GetMapping("/students/above-average")
    public List<Student> aboveAverage() {
        return service.findAboveAverage();
    }

    @GetMapping("/students/city/{city}")
    public List<Student> byCity(@PathVariable String city) {
        return service.findByCity(city);
    }

    @GetMapping("/students/course/{title}")
    public List<Student> byCourse(@PathVariable String title) {
        return service.findByCourse(title);
    }

    @GetMapping("/departments/summary")
    public List<DepartmentSummary> departmentSummary() {
        return service.departmentSummary();
    }

    @PostMapping("/students")
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@RequestBody StudentRequest request) {
        return service.add(request);
    }

    @PostMapping("/students/{studentId}/courses/{courseId}")
    public Student enroll(@PathVariable Long studentId, @PathVariable Long courseId) {
        return service.enroll(studentId, courseId);
    }

    @GetMapping("/departments")
    public List<Department> departments() {
        return service.departments();
    }

    @GetMapping("/courses")
    public List<Course> courses() {
        return service.courses();
    }
}
