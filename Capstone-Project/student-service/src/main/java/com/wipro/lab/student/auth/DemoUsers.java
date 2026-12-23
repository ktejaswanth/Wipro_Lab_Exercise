package com.wipro.lab.student.auth;

import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

// demo accounts for the lab, one per role
@Configuration
public class DemoUsers {

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    CommandLineRunner createDemoUsers(AppUserRepository users, StudentRepository students, PasswordEncoder encoder,
                                      @Value("${app.demo.admin-password}") String adminPassword,
                                      @Value("${app.demo.faculty-password}") String facultyPassword,
                                      @Value("${app.demo.student-password}") String studentPassword) {
        return args -> {
            if (users.count() > 0) {
                return;
            }
            Student first = students.save(new Student("Anil Kumar", "anil@example.com", "CSE"));
            users.save(new AppUser("admin", encoder.encode(adminPassword), Role.ADMIN, null));
            users.save(new AppUser("faculty", encoder.encode(facultyPassword), Role.FACULTY, null));
            users.save(new AppUser("student", encoder.encode(studentPassword), Role.STUDENT, first.getId()));
        };
    }
}
