package com.wipro.lab.student.controller;

import com.wipro.lab.student.service.CourseLookup;
import com.wipro.lab.student.service.ReportService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/students")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @PreAuthorize("@access.canView(#id, authentication)")
    @GetMapping("/{id}/report")
    public ReportService.Report report(@PathVariable Long id) {
        return reportService.report(id);
    }

    @GetMapping("/courses")
    public CourseLookup.CourseResult courses() {
        return reportService.availableCourses();
    }
}
