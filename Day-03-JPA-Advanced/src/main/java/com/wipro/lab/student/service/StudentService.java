package com.wipro.lab.student.service;

import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;

@Service
@Transactional(readOnly = true)
public class StudentService {

    private static final Set<String> SORT_FIELDS = Set.of("studentId", "studentName", "marks");

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public Page<Student> findPage(int page, int size, String sortBy, String direction) {
        String field = SORT_FIELDS.contains(sortBy) ? sortBy : "studentId";
        Sort sort = Sort.by(Sort.Direction.fromOptionalString(direction).orElse(Sort.Direction.ASC), field);
        return repository.findAll(PageRequest.of(Math.max(page, 0), Math.max(size, 1), sort));
    }
}
