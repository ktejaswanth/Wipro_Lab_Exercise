package com.wipro.lab.marks.controller;

import com.wipro.lab.marks.model.Registration;
import com.wipro.lab.marks.repository.RegistrationRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/marks/registrations")
public class RegistrationController {

    private final RegistrationRepository repository;

    public RegistrationController(RegistrationRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Registration> getAll() {
        return repository.findAll();
    }
}
