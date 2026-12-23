package com.wipro.lab.marks.controller;

import com.wipro.lab.marks.model.Marks;
import com.wipro.lab.marks.service.MarksService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "Marks")
@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksService service;

    public MarksController(MarksService service) {
        this.service = service;
    }

    @Operation(summary = "List all")
    @GetMapping
    public List<Marks> getAll() {
        return service.findAll();
    }

    @Operation(summary = "Get one by id")
    @GetMapping("/{id}")
    public Marks getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @Operation(summary = "Create")
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Marks create(@Valid @RequestBody Marks marks) {
        return service.create(marks);
    }

    @Operation(summary = "Update")
    @PutMapping("/{id}")
    public Marks update(@PathVariable Long id, @Valid @RequestBody Marks marks) {
        return service.update(id, marks);
    }

    @Operation(summary = "Delete")
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @PreAuthorize("@access.canView(#studentId, authentication)")
    @GetMapping("/student/{studentId}")
    public List<Marks> getByStudent(@PathVariable Long studentId) {
        return service.findByStudent(studentId);
    }
}
