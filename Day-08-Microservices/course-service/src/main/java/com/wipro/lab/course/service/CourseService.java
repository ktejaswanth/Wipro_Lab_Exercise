package com.wipro.lab.course.service;

import com.wipro.lab.course.model.Course;
import com.wipro.lab.course.repository.CourseRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository repository;

    public CourseService(CourseRepository repository) {
        this.repository = repository;
    }

    public List<Course> findAll() {
        return repository.findAll();
    }

    public Course findById(Long id) {
        return repository.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course " + id + " not found"));
    }

    public Course create(Course course) {
        course.setId(null);
        return repository.save(course);
    }

    public Course update(Long id, Course course) {
        findById(id);
        course.setId(id);
        return repository.save(course);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
