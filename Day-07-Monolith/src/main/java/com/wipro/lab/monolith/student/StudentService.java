package com.wipro.lab.monolith.student;

import com.wipro.lab.monolith.department.DepartmentService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;
    private final DepartmentService departmentService;

    public StudentService(StudentRepository repository, DepartmentService departmentService) {
        this.repository = repository;
        this.departmentService = departmentService;
    }

    public List<Student> findAll() {
        return repository.findAll();
    }

    public Student findById(Long id) {
        return repository.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
    }

    public Student save(Student student) {
        // module dependency: the department must exist
        departmentService.findById(student.getDepartmentId());
        return repository.save(student);
    }
}
