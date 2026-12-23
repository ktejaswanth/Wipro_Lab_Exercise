package com.wipro.lab.student.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

// "course-service" is looked up in Eureka, Spring Cloud LoadBalancer picks the instance
@FeignClient(name = "course-service")
public interface CourseClient {

    @GetMapping("/api/courses")
    List<CourseDto> getCourses();
}
