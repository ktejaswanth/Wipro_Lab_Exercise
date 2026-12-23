package com.wipro.lab.student.service;

import com.wipro.lab.student.client.CourseClient;
import com.wipro.lab.student.client.CourseDto;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.List;

// Kept in its own bean so that the call goes through the circuit breaker proxy
@Component
public class CourseLookup {

    private static final Logger log = LoggerFactory.getLogger(CourseLookup.class);

    private final CourseClient courseClient;

    public CourseLookup(CourseClient courseClient) {
        this.courseClient = courseClient;
    }

    public record CourseResult(String source, List<CourseDto> courses) {
    }

    @CircuitBreaker(name = "courseService", fallbackMethod = "fallback")
    public CourseResult getCourses() {
        return new CourseResult("course-service", courseClient.getCourses());
    }

    private CourseResult fallback(Throwable cause) {
        log.warn("Course service unavailable: {}", cause.getClass().getSimpleName());
        return new CourseResult("fallback - course service is not available", List.of());
    }
}
