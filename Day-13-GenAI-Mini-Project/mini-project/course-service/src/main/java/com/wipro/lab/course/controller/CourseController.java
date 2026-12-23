package com.wipro.lab.course.controller;

import com.wipro.lab.course.model.Course;
import com.wipro.lab.course.service.CourseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "Course")
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    @Operation(summary = "List all")
    @GetMapping
    public List<Course> getAll() {
        return service.findAll();
    }

    @Operation(summary = "Get one by id")
    @GetMapping("/{id}")
    public Course getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @Operation(summary = "Create")
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Course create(@Valid @RequestBody Course course) {
        return service.create(course);
    }

    @Operation(summary = "Update")
    @PutMapping("/{id}")
    public Course update(@PathVariable Long id, @Valid @RequestBody Course course) {
        return service.update(id, course);
    }

    @Operation(summary = "Delete")
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
