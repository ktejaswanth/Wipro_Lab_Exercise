package com.wipro.lab.student.controller;

import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

// Uses the in-memory H2 database, so MySQL is not needed to run the tests.
@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private StudentRepository repository;

    private Long savedId;

    @BeforeEach
    void setUp() {
        repository.deleteAll();
        savedId = repository.save(new Student("Anil Kumar", "CSE", "anil@example.com", 82)).getStudentId();
    }

    @Test
    void listsStudents() throws Exception {
        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].studentName").value("Anil Kumar"));
    }

    @Test
    void createsStudent() throws Exception {
        String body = """
                {"studentName":"Bhavya Sri","department":"ECE","email":"bhavya@example.com","marks":91}
                """;
        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").exists());
    }

    @Test
    void returnsValidationErrors() throws Exception {
        String body = """
                {"studentName":"","department":"ECE","email":"wrong","marks":150}
                """;
        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.studentName").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.marks").exists());
    }

    @Test
    void updatesStudent() throws Exception {
        String body = """
                {"studentName":"Anil K","department":"CSE","email":"anil@example.com","marks":90}
                """;
        mockMvc.perform(put("/students/{id}", savedId).contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.marks").value(90.0));
    }

    @Test
    void returns404ForUnknownStudent() throws Exception {
        mockMvc.perform(get("/students/{id}", 9999))
                .andExpect(status().isNotFound());
    }

    @Test
    void deletesStudent() throws Exception {
        mockMvc.perform(delete("/students/{id}", savedId))
                .andExpect(status().isNoContent());
        mockMvc.perform(get("/students/{id}", savedId))
                .andExpect(status().isNotFound());
    }
}
