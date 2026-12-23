package com.wipro.lab.student.service;

import com.wipro.lab.student.exception.DuplicateStudentException;
import com.wipro.lab.student.exception.InvalidMarksException;
import com.wipro.lab.student.exception.StudentNotFoundException;
import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> findAll() {
        return repository.findAll();
    }

    public Student findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    public List<Student> findByDepartment(String department) {
        return repository.findByDepartment(department);
    }

    public List<Student> findByName(String name) {
        return repository.findByStudentName(name);
    }

    public List<Student> findByMarksAbove(double marks) {
        return repository.findByMarksGreaterThan(marks);
    }

    public Student add(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw new DuplicateStudentException(student.getEmail());
        }
        student.setStudentId(null);
        return repository.save(student);
    }

    public Student update(Long id, Student student) {
        findById(id);
        if (repository.existsByEmailAndStudentIdNot(student.getEmail(), id)) {
            throw new DuplicateStudentException(student.getEmail());
        }
        student.setStudentId(id);
        return repository.save(student);
    }

    public Student updateMarks(Long id, double marks) {
        if (marks < 0 || marks > 100) {
            throw new InvalidMarksException(marks);
        }
        Student student = findById(id);
        student.setMarks(marks);
        return repository.save(student);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
