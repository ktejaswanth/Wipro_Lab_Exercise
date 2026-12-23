package com.wipro.lab.marks.service;

import com.wipro.lab.marks.model.Marks;
import com.wipro.lab.marks.repository.MarksRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository repository;

    public MarksService(MarksRepository repository) {
        this.repository = repository;
    }

    public List<Marks> findAll() {
        return repository.findAll();
    }

    public Marks findById(Long id) {
        return repository.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks " + id + " not found"));
    }

    public Marks create(Marks marks) {
        marks.setId(null);
        return repository.save(marks);
    }

    public Marks update(Long id, Marks marks) {
        findById(id);
        marks.setId(id);
        return repository.save(marks);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }

    public List<Marks> findByStudent(Long studentId) {
        return repository.findByStudentId(studentId);
    }
}
