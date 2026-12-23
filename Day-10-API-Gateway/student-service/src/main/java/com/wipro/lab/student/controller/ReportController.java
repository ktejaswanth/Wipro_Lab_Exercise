package com.wipro.lab.student.controller;

import com.wipro.lab.student.client.CourseDto;
import com.wipro.lab.student.service.ReportService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/{id}/report")
    public ReportService.Report report(@PathVariable Long id) {
        return reportService.report(id);
    }

    @GetMapping("/courses")
    public List<CourseDto> courses() {
        return reportService.availableCourses();
    }
}
