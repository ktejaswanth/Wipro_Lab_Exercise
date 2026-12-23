package com.wipro.lab.student.service;

import com.wipro.lab.student.model.Student;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

// Data is kept in memory for now. A database is added on Day 2.
@Service
public class StudentService {

    private final Map<Long, Student> students = new LinkedHashMap<>();
    private final AtomicLong nextId = new AtomicLong(1);

    public StudentService() {
        add(new Student(null, "Anil Kumar", "CSE", "anil@example.com", 82));
        add(new Student(null, "Bhavya Sri", "ECE", "bhavya@example.com", 91));
    }

    public synchronized List<Student> findAll() {
        return new ArrayList<>(students.values());
    }

    public synchronized Optional<Student> findById(Long id) {
        return Optional.ofNullable(students.get(id));
    }

    public synchronized Student add(Student student) {
        student.setStudentId(nextId.getAndIncrement());
        students.put(student.getStudentId(), student);
        return student;
    }

    public synchronized Optional<Student> update(Long id, Student student) {
        if (!students.containsKey(id)) {
            return Optional.empty();
        }
        student.setStudentId(id);
        students.put(id, student);
        return Optional.of(student);
    }

    public synchronized boolean delete(Long id) {
        return students.remove(id) != null;
    }
}
