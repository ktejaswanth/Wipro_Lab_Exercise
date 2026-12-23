package com.wipro.lab.student.service;

import com.wipro.lab.student.event.StudentEventProducer;
import com.wipro.lab.student.event.StudentRegisteredEvent;
import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;

    private final StudentEventProducer eventProducer;

    public StudentService(StudentRepository repository, StudentEventProducer eventProducer) {
        this.repository = repository;
        this.eventProducer = eventProducer;
    }

    public List<Student> findAll() {
        return repository.findAll();
    }

    public Student findById(Long id) {
        return repository.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student " + id + " not found"));
    }

    public Student create(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw duplicate(student.getEmail());
        }
        student.setId(null);
        Student saved = repository.save(student);
        eventProducer.publish(new StudentRegisteredEvent(
                saved.getId(), saved.getStudentName(), saved.getEmail(), saved.getDepartment()));
        return saved;
    }

    public Student update(Long id, Student student) {
        findById(id);
        if (repository.existsByEmailAndIdNot(student.getEmail(), id)) {
            throw duplicate(student.getEmail());
        }
        student.setId(id);
        return repository.save(student);
    }

    private ResponseStatusException duplicate(String email) {
        return new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered: " + email);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
