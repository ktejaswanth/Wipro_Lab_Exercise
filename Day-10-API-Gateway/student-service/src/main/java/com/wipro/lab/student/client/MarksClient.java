package com.wipro.lab.student.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "marks-service")
public interface MarksClient {

    @GetMapping("/api/marks/student/{studentId}")
    List<MarksDto> getByStudent(@PathVariable("studentId") Long studentId);
}
