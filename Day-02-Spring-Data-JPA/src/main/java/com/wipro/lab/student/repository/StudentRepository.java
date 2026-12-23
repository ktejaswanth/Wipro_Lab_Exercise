package com.wipro.lab.student.repository;

import com.wipro.lab.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
    // save(), findAll(), findById() and deleteById() come from JpaRepository
}
