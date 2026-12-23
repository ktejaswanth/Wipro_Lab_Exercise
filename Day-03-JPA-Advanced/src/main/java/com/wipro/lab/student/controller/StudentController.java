package com.wipro.lab.student.controller;

import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.service.StudentService;
import org.springframework.data.domain.Page;
import org.springframework.data.web.PagedModel;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    // e.g. /students?page=0&size=3&sortBy=marks&direction=desc
    @GetMapping
    public PagedModel<Student> getPage(@RequestParam(defaultValue = "0") int page,
                                       @RequestParam(defaultValue = "5") int size,
                                       @RequestParam(defaultValue = "studentId") String sortBy,
                                       @RequestParam(defaultValue = "asc") String direction) {
        Page<Student> result = service.findPage(page, size, sortBy, direction);
        return new PagedModel<>(result);
    }
}
