package com.wipro.lab.student.config;

import com.wipro.lab.student.model.*;
import com.wipro.lab.student.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;

// Inserts sample rows the first time the application starts.
@Component
public class DataLoader implements CommandLineRunner {

    private final StudentRepository students;
    private final DepartmentRepository departments;
    private final CourseRepository courses;

    public DataLoader(StudentRepository students, DepartmentRepository departments, CourseRepository courses) {
        this.students = students;
        this.departments = departments;
        this.courses = courses;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (students.count() > 0) {
            return;
        }
        Department cse = departments.save(new Department("CSE"));
        Department ece = departments.save(new Department("ECE"));
        Department it = departments.save(new Department("IT"));

        Course java = courses.save(new Course("Java Programming", 4));
        Course dbms = courses.save(new Course("Database Systems", 3));
        Course web = courses.save(new Course("Web Technologies", 3));

        add("Anil Kumar", 82, cse, "Vijayawada", Set.of(java, dbms));
        add("Bhavya Sri", 91, ece, "Guntur", Set.of(java));
        add("Charan Teja", 67, it, "Hyderabad", Set.of(web, dbms));
        add("Divya Rani", 74, cse, "Vijayawada", Set.of(web));
        add("Eswar Rao", 58, ece, "Vizag", Set.of(dbms));
        add("Farhana Begum", 88, cse, "Guntur", Set.of(java, web));
        add("Ganesh Babu", 45, it, "Tirupati", Set.of(java));
    }

    private void add(String name, double marks, Department department, String city, Set<Course> chosen) {
        String email = name.split(" ")[0].toLowerCase() + "@example.com";
        Student student = new Student(name, email, marks);
        student.setDepartment(department);
        student.setAddress(new Address("Main Road", city, "520001"));
        student.setCourses(new HashSet<>(chosen));
        students.save(student);
    }
}
