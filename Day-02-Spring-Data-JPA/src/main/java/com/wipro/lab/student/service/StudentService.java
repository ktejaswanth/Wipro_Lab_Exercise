package com.wipro.lab.student.service;

import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> findAll() {
        return repository.findAll();
    }

    public Optional<Student> findById(Long id) {
        return repository.findById(id);
    }

    public Student add(Student student) {
        student.setStudentId(null);
        return repository.save(student);
    }

    public Optional<Student> update(Long id, Student student) {
        if (!repository.existsById(id)) {
            return Optional.empty();
        }
        student.setStudentId(id);
        return Optional.of(repository.save(student));
    }

    public boolean delete(Long id) {
        if (!repository.existsById(id)) {
            return false;
        }
        repository.deleteById(id);
        return true;
    }
}
